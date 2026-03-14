import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Loader2, Bot, User } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  streaming?: boolean;
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

async function createConversation(): Promise<number> {
  const r = await fetch(`${BASE}/api/openai/conversations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: "Site Chat" }),
  });
  const data = await r.json();
  return data.id;
}

const SUGGESTED = [
  "What GFRC products do you make?",
  "How long does a project take?",
  "Can you work from CAD files?",
  "How do I get a quote?",
];

export function ChatBox() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Welcome to Tashkel GFRC! I'm here to answer your questions about our architectural concrete elements. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [convId, setConvId] = useState<number | null>(null);
  const [showSuggested, setShowSuggested] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && !convId) {
      createConversation().then(setConvId).catch(console.error);
    }
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open, convId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading || !convId) return;

    const userMsg = text.trim();
    setInput("");
    setShowSuggested(false);
    setLoading(true);

    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setMessages((prev) => [...prev, { role: "assistant", content: "", streaming: true }]);

    try {
      const resp = await fetch(`${BASE}/api/openai/conversations/${convId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: userMsg }),
      });

      if (!resp.body) throw new Error("No stream");

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          try {
            const json = JSON.parse(line.slice(6));
            if (json.content) {
              setMessages((prev) => {
                const next = [...prev];
                const last = next[next.length - 1];
                if (last?.role === "assistant") {
                  next[next.length - 1] = { ...last, content: last.content + json.content };
                }
                return next;
              });
            }
            if (json.done) {
              setMessages((prev) => {
                const next = [...prev];
                const last = next[next.length - 1];
                if (last?.role === "assistant") {
                  next[next.length - 1] = { ...last, streaming: false };
                }
                return next;
              });
            }
          } catch {}
        }
      }
    } catch (e) {
      setMessages((prev) => {
        const next = [...prev];
        next[next.length - 1] = {
          role: "assistant",
          content: "Sorry, something went wrong. Please try again or contact us directly at 0933295100.",
          streaming: false,
        };
        return next;
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating button */}
      <motion.button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground flex items-center justify-center shadow-[0_8px_32px_hsl(44_54%_44%/0.4)] hover:shadow-[0_8px_40px_hsl(44_54%_44%/0.6)] transition-shadow duration-300"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: open ? 0 : 1, opacity: open ? 0 : 1 }}
        transition={{ type: "spring", bounce: 0.4 }}
        aria-label="Open chat"
      >
        <MessageCircle size={24} />
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-none animate-ping bg-primary/30 pointer-events-none" style={{ animationDuration: "2s" }} />
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: "spring", bounce: 0.25, duration: 0.45 }}
            className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] flex flex-col bg-card border border-border/50 shadow-2xl"
            style={{ height: 520, maxHeight: "80vh" }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-border/40 bg-background/60 backdrop-blur-sm flex-shrink-0">
              <div className="w-9 h-9 bg-primary/15 flex items-center justify-center flex-shrink-0">
                <Bot size={18} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground font-display tracking-wide">Tashkel Assistant</p>
                <p className="text-[10px] text-primary/70 tracking-widest uppercase">GFRC Experts · Damascus</p>
              </div>
              <motion.button
                onClick={() => setOpen(false)}
                className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors flex-shrink-0"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={16} />
              </motion.button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scroll-smooth">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                >
                  <div className={`w-7 h-7 flex-shrink-0 flex items-center justify-center text-xs mt-0.5 ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground"
                  }`}>
                    {msg.role === "user" ? <User size={13} /> : <Bot size={13} />}
                  </div>
                  <div className={`max-w-[80%] px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-primary/15 text-foreground border border-primary/20"
                      : "bg-secondary/40 text-foreground border border-border/30"
                  }`}>
                    {msg.content}
                    {msg.streaming && (
                      <motion.span
                        animate={{ opacity: [1, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity }}
                        className="inline-block w-1 h-3.5 bg-primary ml-0.5 align-middle"
                      />
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Suggested questions */}
              <AnimatePresence>
                {showSuggested && messages.length === 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-2 pt-1"
                  >
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground px-1">Suggested questions</p>
                    {SUGGESTED.map((q, i) => (
                      <motion.button
                        key={i}
                        whileHover={{ x: 4, borderColor: "hsl(var(--primary))" }}
                        onClick={() => sendMessage(q)}
                        className="w-full text-left text-xs px-3 py-2 border border-border/40 text-muted-foreground hover:text-foreground transition-colors duration-200"
                      >
                        {q}
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
              className="flex items-center gap-2 px-4 py-3 border-t border-border/40 bg-background/40 backdrop-blur-sm flex-shrink-0"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about our GFRC work..."
                disabled={loading || !convId}
                className="flex-1 bg-secondary/30 border border-border/40 focus:border-primary/60 focus:ring-0 outline-none px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors"
              />
              <motion.button
                type="submit"
                disabled={loading || !input.trim() || !convId}
                className="w-9 h-9 flex-shrink-0 bg-primary disabled:opacity-40 text-primary-foreground flex items-center justify-center transition-opacity"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
              >
                {loading ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <Send size={15} />
                )}
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
