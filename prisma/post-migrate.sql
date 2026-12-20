CREATE EXTENSION IF NOT EXISTS vector;

CREATE INDEX IF NOT EXISTS idx_knowledge_chunk_embedding_hnsw
ON "KnowledgeChunk" USING hnsw (embedding vector_cosine_ops)
WITH (m = 16, ef_construction = 64);

CREATE INDEX IF NOT EXISTS idx_action_queue_open_urgent
ON "ActionQueueItem" ("priority", "createdAt")
WHERE "status" = 'OPEN';
