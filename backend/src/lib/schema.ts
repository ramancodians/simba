import {
  pgTable,
  text,
  uuid,
  timestamp,
  jsonb,
  index,
  pgSchema,
} from "drizzle-orm/pg-core";
import { vector } from "pgvector/drizzle-orm";

// Vector schema for RAG/LLM operations
export const vectorsSchema = pgSchema("vectors");

export const documents = vectorsSchema.table(
  "documents",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    content: text("content").notNull(),
    metadata: jsonb("metadata").default({}),
    embedding: vector("embedding", { dimensions: 1536 }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    embeddingIndex: index("documents_embedding_idx").on(table.embedding),
    metadataIndex: index("documents_metadata_idx").on(table.metadata),
  })
);

export const conversations = vectorsSchema.table(
  "conversations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id"),
    title: text("title"),
    metadata: jsonb("metadata").default({}),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    metadataIndex: index("conversations_metadata_idx").on(table.metadata),
  })
);

export const messages = vectorsSchema.table(
  "messages",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    conversationId: uuid("conversation_id").references(() => conversations.id, {
      onDelete: "cascade",
    }),
    role: text("role", { enum: ["user", "assistant", "system"] }).notNull(),
    content: text("content").notNull(),
    embedding: vector("embedding", { dimensions: 1536 }),
    metadata: jsonb("metadata").default({}),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    embeddingIndex: index("messages_embedding_idx").on(table.embedding),
    metadataIndex: index("messages_metadata_idx").on(table.metadata),
  })
);

// Main application tables (existing schema)
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").unique().notNull(),
  passwordHash: text("password_hash").notNull(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  role: text("role", { enum: ["admin", "user"] }).default("user"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

// Export types
export type Document = typeof documents.$inferSelect;
export type NewDocument = typeof documents.$inferInsert;
export type Conversation = typeof conversations.$inferSelect;
export type NewConversation = typeof conversations.$inferInsert;
export type Message = typeof messages.$inferSelect;
export type NewMessage = typeof messages.$inferInsert;
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
