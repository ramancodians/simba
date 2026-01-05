import { eq, sql, desc } from "drizzle-orm";
import { db } from "./database.js";
import {
  documents,
  conversations,
  messages,
  type NewDocument,
  type NewConversation,
  type NewMessage,
} from "./schema.js";

// Document operations for RAG
export class DocumentService {
  static async create(doc: NewDocument) {
    const [result] = await db.insert(documents).values(doc).returning();
    return result;
  }

  static async findById(id: string) {
    const [result] = await db
      .select()
      .from(documents)
      .where(eq(documents.id, id));
    return result;
  }

  static async similaritySearch(
    queryEmbedding: number[],
    threshold = 0.8,
    limit = 10
  ) {
    const embeddingString = `[${queryEmbedding.join(",")}]`;

    const result = await db.execute(sql`
      SELECT 
        id,
        content,
        metadata,
        1 - (embedding <=> ${embeddingString}::vector) as similarity
      FROM vectors.documents
      WHERE 1 - (embedding <=> ${embeddingString}::vector) > ${threshold}
      ORDER BY embedding <=> ${embeddingString}::vector
      LIMIT ${limit}
    `);

    return result.rows;
  }

  static async updateEmbedding(id: string, embedding: number[]) {
    const embeddingString = `[${embedding.join(",")}]`;

    await db.execute(sql`
      UPDATE vectors.documents 
      SET embedding = ${embeddingString}::vector, updated_at = NOW()
      WHERE id = ${id}
    `);
  }

  static async delete(id: string) {
    await db.delete(documents).where(eq(documents.id, id));
  }
}

// Conversation operations for chat
export class ConversationService {
  static async create(conv: NewConversation) {
    const [result] = await db.insert(conversations).values(conv).returning();
    return result;
  }

  static async findById(id: string) {
    const [result] = await db
      .select()
      .from(conversations)
      .where(eq(conversations.id, id));
    return result;
  }

  static async findByUserId(userId: string) {
    return await db
      .select()
      .from(conversations)
      .where(eq(conversations.userId, userId))
      .orderBy(desc(conversations.updatedAt));
  }

  static async addMessage(message: NewMessage) {
    const [result] = await db.insert(messages).values(message).returning();

    // Update conversation timestamp
    if (message.conversationId) {
      await db.execute(sql`
        UPDATE vectors.conversations 
        SET updated_at = NOW() 
        WHERE id = ${message.conversationId}
      `);
    }

    return result;
  }

  static async getMessages(conversationId: string) {
    return await db
      .select()
      .from(messages)
      .where(eq(messages.conversationId, conversationId))
      .orderBy(messages.createdAt);
  }

  static async semanticSearch(
    queryEmbedding: number[],
    conversationId?: string,
    limit = 5
  ) {
    const embeddingString = `[${queryEmbedding.join(",")}]`;

    let query = sql`
      SELECT 
        id,
        conversation_id,
        role,
        content,
        metadata,
        1 - (embedding <=> ${embeddingString}::vector) as similarity
      FROM vectors.messages
      WHERE embedding IS NOT NULL
    `;

    if (conversationId) {
      query = sql`${query} AND conversation_id = ${conversationId}`;
    }

    query = sql`${query}
      ORDER BY embedding <=> ${embeddingString}::vector
      LIMIT ${limit}
    `;

    const result = await db.execute(query);
    return result.rows;
  }
}

// Utility functions for embeddings
export class EmbeddingUtils {
  static async generateEmbedding(text: string): Promise<number[]> {
    const gKey = process.env.GOOGLE_API_KEY;
    if (gKey) {
      // Use Google Generative Language API v1beta2 embedding endpoint
      // Model discovered in the workspace: "models/embedding-gecko-001"
      const baseUrl = `https://generativelanguage.googleapis.com/v1beta2/models/embedding-gecko-001:embedText?key=${gKey}`;

      const res = await fetch(baseUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!res.ok) {
        const bodyText = await res.text();
        throw new Error(`Google embedding request failed: ${res.status} ${bodyText}`);
      }

      const data = await res.json();

      // Try several likely response shapes returned by Google's embedText
      const embedding =
        data.embedding ||
        data.embeddings?.[0]?.embedding ||
        data.output?.[0]?.embedding ||
        data.outputs?.[0]?.embedding ||
        data.result?.embedding ||
        data.result?.embeddings?.[0] ||
        null;

      if (embedding && Array.isArray(embedding)) {
        return embedding as number[];
      }

      // Some responses may return nested arrays
      const possible = data?.embeddings || data?.outputs || data?.result || null;
      if (Array.isArray(possible) && possible[0]) {
        const first = possible[0];
        if (Array.isArray(first)) return first as number[];
        if (Array.isArray(first?.embedding)) return first.embedding as number[];
      }

      throw new Error("Invalid embedding response from Google API");
    }

    // Fallback to OpenAI embeddings
    const apiKey = process.env.OPENAI_API_KEY;
    const model = process.env.OPENAI_EMBEDDING_MODEL || "text-embedding-3-small";

    if (!apiKey) {
      throw new Error("OPENAI_API_KEY or GOOGLE_API_KEY is not set in environment");
    }

    const res = await fetch("https://api.openai.com/v1/embeddings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ model, input: text }),
    });

    if (!res.ok) {
      const body = await res.text();
      throw new Error(`Embedding request failed: ${res.status} ${body}`);
    }

    const data = await res.json();
    if (!data || !data.data || !data.data[0] || !data.data[0].embedding) {
      throw new Error("Invalid embedding response from provider");
    }

    return data.data[0].embedding as number[];
  }

  static cosineSimilarity(a: number[], b: number[]): number {
    const dotProduct = a.reduce((sum, val, i) => sum + val * b[i], 0);
    const magnitudeA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
    const magnitudeB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
    return dotProduct / (magnitudeA * magnitudeB);
  }
}
