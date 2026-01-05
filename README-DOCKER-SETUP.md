# PostgreSQL + pgvector with Drizzle ORM Setup

This setup provides a complete PostgreSQL database with pgvector extension for RAG and LLM applications, using Drizzle ORM for type-safe database operations.

## 🚀 Quick Start (Local Development)

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ or Bun
- AWS CLI (for production deployment)

### 1. Local Development Setup

```bash
# Make setup script executable
chmod +x scripts/setup-local.sh

# Run setup script
./scripts/setup-local.sh
```

Or manually:

```bash
# Copy environment file
cp backend/.env.example backend/.env

# Start PostgreSQL with pgvector
docker-compose up -d postgres

# Install dependencies
cd backend && bun install

# Run migrations
bun run db:migrate

# Start development server
bun run dev
```

### 2. Database Access

**PostgreSQL Connection:**
- Host: `localhost`
- Port: `5432`
- Database: `simba_beer_db`
- Username: `simba_app_user`
- Password: `dev_password`

**pgAdmin (Optional):**
- URL: http://localhost:5050
- Email: `admin@example.com`
- Password: `admin`

## 📊 Database Schema

### Vector Tables (for RAG/LLM)

```sql
-- Documents for RAG
vectors.documents (
  id UUID PRIMARY KEY,
  content TEXT,
  metadata JSONB,
  embedding vector(1536), -- OpenAI ada-002 dimensions
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Conversations for chat
vectors.conversations (
  id UUID PRIMARY KEY,
  user_id UUID,
  title TEXT,
  metadata JSONB,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Messages in conversations
vectors.messages (
  id UUID PRIMARY KEY,
  conversation_id UUID,
  role TEXT, -- 'user', 'assistant', 'system'
  content TEXT,
  embedding vector(1536),
  metadata JSONB,
  created_at TIMESTAMP
)
```

## 🔧 Drizzle ORM Usage

### Basic Operations

```typescript
import { db } from './lib/database.js';
import { documents, conversations, messages } from './lib/schema.js';
import { DocumentService, ConversationService } from './lib/vector-operations.js';

// Create a document
const doc = await DocumentService.create({
  content: "Your document content",
  metadata: { source: "upload", type: "pdf" },
  embedding: [0.1, 0.2, 0.3, ...] // 1536 dimensions
});

// Similarity search
const similar = await DocumentService.similaritySearch(
  queryEmbedding, // [0.1, 0.2, ...]
  0.8, // threshold
  10   // limit
);

// Create conversation
const conv = await ConversationService.create({
  userId: "user-uuid",
  title: "Chat about documents"
});

// Add message
const message = await ConversationService.addMessage({
  conversationId: conv.id,
  role: "user",
  content: "What is this document about?",
  embedding: messageEmbedding
});
```

### Available Scripts

```bash
# Generate migrations
bun run db:generate

# Run migrations
bun run db:migrate

# Push schema changes (development)
bun run db:push

# Open Drizzle Studio
bun run db:studio
```

## 🚀 Production Deployment

### 1. Infrastructure Setup (Terraform)

```bash
cd terraform

# Copy and configure variables
cp terraform.tfvars.example terraform.tfvars
# Edit terraform.tfvars with your values

# Initialize Terraform
terraform init

# Plan deployment
terraform plan

# Deploy infrastructure
terraform apply
```

### 2. Application Deployment

```bash
# Make deploy script executable
chmod +x scripts/deploy.sh

# Deploy to AWS ECS
./scripts/deploy.sh
```

## 🏗️ Infrastructure Components

### AWS Resources Created:
- **VPC** with public/private subnets
- **RDS PostgreSQL 16** with pgvector extension
- **ECS Fargate** cluster and service
- **Application Load Balancer**
- **ECR** repository for Docker images
- **Secrets Manager** for database credentials
- **CloudWatch** logs and monitoring
- **IAM** roles and policies

### Key Features:
- **Auto-scaling** ECS service
- **Health checks** and monitoring
- **Secure networking** (private subnets)
- **Encrypted storage** and secrets
- **Vector similarity search** optimized indexes

## 🔍 Vector Operations

### Similarity Search Function

```sql
-- Built-in similarity search function
SELECT * FROM vectors.similarity_search(
  '[0.1,0.2,0.3,...]'::vector(1536), -- query embedding
  0.8,  -- similarity threshold
  10    -- max results
);
```

### Indexes for Performance

```sql
-- Vector indexes using IVFFlat
CREATE INDEX documents_embedding_idx ON vectors.documents 
USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);

-- Metadata indexes using GIN
CREATE INDEX documents_metadata_idx ON vectors.documents 
USING GIN (metadata);
```

## 🛠️ Development Tools

### Docker Compose Services

```yaml
# Start all services
docker-compose up -d

# Start with pgAdmin
docker-compose --profile tools up -d

# View logs
docker-compose logs -f postgres

# Stop services
docker-compose down
```

### Environment Variables

```bash
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=simba_beer_db
DB_USER=simba_app_user
DB_PASSWORD=dev_password

# pgAdmin
PGADMIN_EMAIL=admin@example.com
PGADMIN_PASSWORD=admin
PGADMIN_PORT=5050
```

## 📝 Next Steps

1. **Integrate Embedding Service**: Implement `EmbeddingUtils.generateEmbedding()` with your preferred service (OpenAI, Cohere, etc.)

2. **Add RAG Endpoints**: Create API routes for document upload, search, and chat

3. **Implement Chat Interface**: Connect frontend to vector operations

4. **Configure Monitoring**: Set up CloudWatch dashboards and alerts

5. **SSL Certificate**: Add HTTPS support with ACM certificate

## 🔧 Troubleshooting

### Common Issues:

1. **pgvector extension not found**:
   ```bash
   docker-compose exec postgres psql -U simba_app_user -d simba_beer_db -c "CREATE EXTENSION vector;"
   ```

2. **Migration errors**:
   ```bash
   # Reset migrations
   rm -rf backend/database/migrations/*
   bun run db:generate
   bun run db:migrate
   ```

3. **Connection issues**:
   ```bash
   # Check PostgreSQL status
   docker-compose ps postgres
   docker-compose logs postgres
   ```

## 📚 Resources

- [pgvector Documentation](https://github.com/pgvector/pgvector)
- [Drizzle ORM Docs](https://orm.drizzle.team/)
- [PostgreSQL Vector Operations](https://github.com/pgvector/pgvector#querying)
- [AWS ECS Best Practices](https://docs.aws.amazon.com/AmazonECS/latest/bestpracticesguide/)