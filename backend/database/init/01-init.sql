-- Initialize database with pgvector extension
CREATE EXTENSION IF NOT EXISTS vector;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create schema for vector operations
CREATE SCHEMA IF NOT EXISTS vectors;

-- Grant permissions
GRANT ALL PRIVILEGES ON DATABASE simba_beer_db TO simba_app_user;
GRANT ALL ON SCHEMA public TO simba_app_user;
GRANT ALL ON SCHEMA vectors TO simba_app_user;

-- Create vector tables for RAG/LLM operations
CREATE TABLE IF NOT EXISTS vectors.documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    content TEXT NOT NULL,
    metadata JSONB DEFAULT '{}',
    embedding vector(1536), -- OpenAI ada-002 dimension
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS vectors.conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID,
    title TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS vectors.messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID REFERENCES vectors.conversations(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
    content TEXT NOT NULL,
    embedding vector(1536),
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for vector similarity search
CREATE INDEX IF NOT EXISTS documents_embedding_idx ON vectors.documents 
USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);

CREATE INDEX IF NOT EXISTS messages_embedding_idx ON vectors.messages 
USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);

-- Create indexes for metadata queries
CREATE INDEX IF NOT EXISTS documents_metadata_idx ON vectors.documents USING GIN (metadata);
CREATE INDEX IF NOT EXISTS conversations_metadata_idx ON vectors.conversations USING GIN (metadata);
CREATE INDEX IF NOT EXISTS messages_metadata_idx ON vectors.messages USING GIN (metadata);

-- Create function for similarity search
CREATE OR REPLACE FUNCTION vectors.similarity_search(
    query_embedding vector(1536),
    match_threshold float DEFAULT 0.8,
    match_count int DEFAULT 10
)
RETURNS TABLE (
    id UUID,
    content TEXT,
    metadata JSONB,
    similarity float
)
LANGUAGE sql
AS $$
    SELECT 
        id,
        content,
        metadata,
        1 - (embedding <=> query_embedding) as similarity
    FROM vectors.documents
    WHERE 1 - (embedding <=> query_embedding) > match_threshold
    ORDER BY embedding <=> query_embedding
    LIMIT match_count;
$$;