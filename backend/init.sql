-- Initial database setup for AgroNet UK
-- This runs on first container startup

-- Create extension if not exists
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Note: Tables will be created by TypeORM synchronization
-- In production, you should use migrations instead of synchronize: true
