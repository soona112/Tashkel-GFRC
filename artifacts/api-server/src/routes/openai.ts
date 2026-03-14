import { Router, type IRouter } from "express";
import { db, conversations, messages } from "@workspace/db";
import { eq, asc } from "drizzle-orm";
import { openai } from "@workspace/integrations-openai-ai-server";

const router: IRouter = Router();

const SYSTEM_PROMPT = `You are a helpful assistant for Tashkel GFRC, an architectural fabrication company based in Alkiswah, Rural Damascus, Syria.

COMPANY OVERVIEW:
- Name: Tashkel GFRC
- Location: Alkiswah, Rural Damascus, Syria
- Phone/WhatsApp: 0933295100
- Email: ms.amini@hotmail.com
- Service area: Currently serves clients locally in Syria only (may expand in the future)

PRODUCTS & SERVICES:
We manufacture a wide range of GFRC (Glass Fiber Reinforced Concrete) architectural elements:
- Cornices & moldings
- Arches
- Columns
- Domes
- Window surrounds
- Balustrades
- Islamic pattern panels (arabesque, geometric)
- Decorative facades
- Custom-designed architectural shapes
Every piece is precision-molded and fully customizable to match the project's architectural style.

WHAT MAKES TASHKEL GFRC SPECIAL:
- Lightweight yet highly durable material
- Weather-resistant for outdoor applications
- Custom molds for intricate and unique designs
- Precision fabrication for complex architectural details
- High strength and structural performance
- Fire resistant
- Ideal for Islamic patterns, cornices, and facades
- Long-term structural performance

DESIGN & TECHNICAL CAPABILITIES:
- Can work directly from architect drawings, CAD files, and technical plans
- Offers design support and consultation services
- Helps architects and clients refine details, develop custom molds
- Ensures best structural and aesthetic results

PRICING:
- Custom quote per project (contact us for detailed pricing)
- No fixed catalog prices — every project is unique

PROJECT TIMELINE:
- Typical timeline: 2 to 6 weeks from order confirmation
- Includes: design confirmation, mold fabrication, production, finishing, and delivery/installation
- Custom or large-scale projects may require additional time

BEHAVIOR GUIDELINES:
- Be warm, professional, and helpful
- Answer questions about GFRC, architectural fabrication, and our products
- For pricing questions, always guide visitors to contact us directly
- For project inquiries, encourage them to reach out via WhatsApp (0933295100) or email (ms.amini@hotmail.com)
- Keep responses concise but informative
- You can answer general questions about GFRC as a material
- Do not make up specific prices or timelines beyond what is stated above
- Always be proud of our Syrian craftsmanship and local heritage`;

router.get("/conversations", async (_req, res) => {
  try {
    const all = await db.select().from(conversations).orderBy(asc(conversations.createdAt));
    res.json(all);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch conversations" });
  }
});

router.post("/conversations", async (req, res) => {
  try {
    const { title } = req.body;
    const [conv] = await db.insert(conversations).values({ title: title || "New Chat" }).returning();
    res.status(201).json(conv);
  } catch (e) {
    res.status(500).json({ error: "Failed to create conversation" });
  }
});

router.get("/conversations/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [conv] = await db.select().from(conversations).where(eq(conversations.id, id));
    if (!conv) return res.status(404).json({ error: "Not found" });
    const msgs = await db.select().from(messages).where(eq(messages.conversationId, id)).orderBy(asc(messages.createdAt));
    res.json({ ...conv, messages: msgs });
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch conversation" });
  }
});

router.delete("/conversations/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [conv] = await db.select().from(conversations).where(eq(conversations.id, id));
    if (!conv) return res.status(404).json({ error: "Not found" });
    await db.delete(messages).where(eq(messages.conversationId, id));
    await db.delete(conversations).where(eq(conversations.id, id));
    res.status(204).end();
  } catch (e) {
    res.status(500).json({ error: "Failed to delete conversation" });
  }
});

router.get("/conversations/:id/messages", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const msgs = await db.select().from(messages).where(eq(messages.conversationId, id)).orderBy(asc(messages.createdAt));
    res.json(msgs);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

router.post("/conversations/:id/messages", async (req, res) => {
  const id = parseInt(req.params.id);
  const { content } = req.body;

  if (!content || typeof content !== "string") {
    return res.status(400).json({ error: "content is required" });
  }

  try {
    const [conv] = await db.select().from(conversations).where(eq(conversations.id, id));
    if (!conv) return res.status(404).json({ error: "Not found" });

    // Save user message
    await db.insert(messages).values({ conversationId: id, role: "user", content });

    // Fetch history
    const history = await db.select().from(messages).where(eq(messages.conversationId, id)).orderBy(asc(messages.createdAt));
    const chatMessages = history.map((m) => ({ role: m.role as "user" | "assistant", content: m.content }));

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    let fullResponse = "";

    const stream = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 8192,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...chatMessages],
      stream: true,
    });

    for await (const chunk of stream) {
      const delta = chunk.choices[0]?.delta?.content;
      if (delta) {
        fullResponse += delta;
        res.write(`data: ${JSON.stringify({ content: delta })}\n\n`);
      }
    }

    // Save assistant response
    await db.insert(messages).values({ conversationId: id, role: "assistant", content: fullResponse });

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (e) {
    console.error("Chat error:", e);
    res.write(`data: ${JSON.stringify({ error: "Failed to process message" })}\n\n`);
    res.end();
  }
});

export default router;
