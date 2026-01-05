import { Router } from "express";
import {
  DocumentService,
  ConversationService,
  EmbeddingUtils,
} from "../lib/vector-operations.js";
import { logger } from "../lib/logger.js";

const router = Router();

// POST /api/chat
// body: { message: string, conversationId?: string, userId?: string }
router.post("/", async (req, res) => {
  try {
    const { message, conversationId, userId } = req.body as {
      message?: string;
      conversationId?: string;
      userId?: string;
    };

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "message is required" });
    }

    logger.info("/api/chat received message", { message: message.slice(0, 100) });

    // 1) Create embedding for user message
    logger.debug("Generating embedding for user message");
    const userEmbedding = await EmbeddingUtils.generateEmbedding(message);
    logger.debug("User embedding generated", { length: userEmbedding.length });

    // 2) Find relevant documents
    const docs = await DocumentService.similaritySearch(userEmbedding, 0.6, 5);

    // 3) Build context from documents
    const context = (docs || [])
      .map((d: any, i: number) => `Document ${i + 1}: ${d.content}`)
      .join("\n\n");

    // 4) Call LLM provider: prefer Google Generative API if configured
    const gKey = process.env.GOOGLE_API_KEY;
    const apiKey = process.env.OPENAI_API_KEY;
    const chatModel = process.env.OPENAI_CHAT_MODEL || "gpt-3.5-turbo";

    let assistantReply = "";

    if (gKey) {
      logger.debug("Calling Google Generative API for chat");
      const prompt = `Context:\n${context}\n\nUser question:\n${message}`;
      const url = `https://generativelanguage.googleapis.com/v1beta2/models/text-bison-001:generateText?key=${gKey}`;
      const gResp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: { text: prompt }, maxOutputTokens: 800, temperature: 0.2 }),
      });

      logger.debug("Google response status", { status: gResp.status });
      if (!gResp.ok) {
        const body = await gResp.text();
        logger.error("Google Generative request failed", { status: gResp.status, body });
        return res.status(502).json({ error: "LLM request failed", detail: body });
      }

      const gData = await gResp.json();
      logger.debug("Google response body", { sample: JSON.stringify(gData).slice(0, 1000) });
      assistantReply =
        gData.output?.[0]?.content ||
        gData.candidates?.[0]?.content ||
        gData.candidates?.[0]?.output ||
        gData.candidates?.[0]?.content?.[0]?.text ||
        (typeof gData.output === "string" ? gData.output : "");
    } else {
      if (!apiKey) {
        return res.status(500).json({ error: "OPENAI_API_KEY or GOOGLE_API_KEY not configured on server" });
      }

      const messages = [
        {
          role: "system",
          content:
            "You are an assistant that answers user questions using the provided context. If the answer is not in the context, be honest and say you don't know.",
        },
        { role: "user", content: `Context:\n${context}\n\nUser question:\n${message}` },
      ];

      const oResp = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({ model: chatModel, messages, max_tokens: 800 }),
      });

      logger.debug("OpenAI response status", { status: oResp.status });
      if (!oResp.ok) {
        const body = await oResp.text();
        logger.error("OpenAI request failed", { status: oResp.status, body });
        return res.status(502).json({ error: "LLM request failed", detail: body });
      }

      const oData = await oResp.json();
      logger.debug("OpenAI response body", { sample: JSON.stringify(oData).slice(0, 1000) });
      assistantReply = oData?.choices?.[0]?.message?.content || "";
    }
    // assistantReply is now populated from either Google or OpenAI branch above

    // 5) Persist conversation and messages (best-effort)
    let convId = conversationId;
    if (!convId) {
      const newConv = await ConversationService.create({ userId, title: message });
      convId = newConv.id;
    }

    // Save user message
    await ConversationService.addMessage({
      conversationId: convId,
      role: "user",
      content: message,
      embedding: userEmbedding,
    });

    // Save assistant message and its embedding
    try {
      const assistantEmbedding = await EmbeddingUtils.generateEmbedding(
        assistantReply
      );
      await ConversationService.addMessage({
        conversationId: convId,
        role: "assistant",
        content: assistantReply,
        embedding: assistantEmbedding,
      });
    } catch (e) {
      // If assistant embedding fails, still save the message without embedding
      await ConversationService.addMessage({
        conversationId: convId,
        role: "assistant",
        content: assistantReply,
        embedding: null as any,
      });
    }

    return res.json({ reply: assistantReply, docs, conversationId: convId });
  } catch (err: any) {
    console.error("/api/chat error", err?.message || err);
    return res.status(500).json({ error: err?.message || String(err) });
  }
});

export default router;
