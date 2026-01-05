# Simba Beer - Full Stack Application

A modern full-stack application with PostgreSQL + pgvector for RAG/LLM capabilities, built with React frontend and Node.js backend.

## 🚀 Quick Start (Local Development)

### Prerequisites
- **Docker & Docker Compose** (for PostgreSQL + pgvector)
- **Node.js 18+** or **Bun** (recommended)
- **Git**

### 1. Clone and Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd simba-beer

# Install root dependencies
npm install
```

### 2. Database Setup (PostgreSQL + pgvector)

```bash
# Option A: Use the automated setup script
chmod +x scripts/setup-local.sh
./scripts/setup-local.sh

# Option B: Manual setup
cp backend/.env.example backend/.env
docker-compose up -d postgres
cd backend && bun install && bun run db:migrate
```

### 3. Start Development Servers

```bash
# Start both frontend and backend
npm run dev

# Or start individually:
# Backend: cd backend && bun run dev
# Frontend: cd frontend && npm run dev
```

### 4. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **pgAdmin** (optional): http://localhost:5050
  - Email: `admin@example.com`
  - Password: `admin`

## 🗄️ Database Information

**PostgreSQL Connection:**
- Host: `localhost`
- Port: `5432`
- Database: `simba_beer_db`
- Username: `simba_app_user`
- Password: `dev_password`

**Features:**
- PostgreSQL 16 with pgvector extension
- Vector similarity search for RAG/LLM
- Drizzle ORM with type-safe operations
- Optimized indexes for embeddings

## 📁 Project Structure

```
├── frontend/          # React + Vite frontend
├── backend/           # Node.js + Express backend
│   ├── src/
│   │   ├── lib/
│   │   │   ├── database.ts      # Database connection
│   │   │   ├── schema.ts        # Drizzle schema
│   │   │   └── vector-operations.ts # RAG/LLM operations
│   │   └── routes/
│   └── database/
│       ├── init/               # Database initialization
│       └── migrations/         # Drizzle migrations
├── terraform/         # AWS infrastructure
├── scripts/          # Deployment scripts
└── docker-compose.yml # Local development database
```

## 🛠️ Available Scripts

### Root Level
```bash
npm run dev          # Start both frontend and backend
npm run build        # Build both applications
npm run lint         # Lint all code
```

### Backend
```bash
cd backend
bun run dev          # Start development server
bun run build        # Build for production
bun run db:generate  # Generate database migrations
bun run db:migrate   # Run migrations
bun run db:studio    # Open Drizzle Studio
```

### Frontend
```bash
cd frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

## 🔧 Database Operations

### Drizzle ORM Usage

```typescript
import { db } from './lib/database.js';
import { DocumentService, ConversationService } from './lib/vector-operations.js';

// Create document with embedding
const doc = await DocumentService.create({
  content: "Document content",
  metadata: { source: "upload" },
  embedding: [0.1, 0.2, 0.3, ...] // 1536 dimensions
});

// Similarity search
const results = await DocumentService.similaritySearch(
  queryEmbedding,
  0.8, // threshold
  10   // limit
);
```

### Database Management

```bash
# Reset database
docker-compose down -v
docker-compose up -d postgres

# View logs
docker-compose logs -f postgres

# Access PostgreSQL directly
docker-compose exec postgres psql -U simba_app_user -d simba_beer_db
```

## 🚀 Production Deployment

### AWS Infrastructure (Terraform)

```bash
cd terraform
cp terraform.tfvars.example terraform.tfvars
# Edit terraform.tfvars with your values

terraform init
terraform plan
terraform apply
```

### Application Deployment

```bash
# Deploy to AWS ECS
chmod +x scripts/deploy.sh
./scripts/deploy.sh
```

## 🔍 Features

- **Authentication**: JWT-based auth system
- **Vector Database**: PostgreSQL with pgvector for RAG
- **Type Safety**: Full TypeScript with Drizzle ORM
- **Modern Stack**: React, Vite, Express, Tailwind CSS
- **Production Ready**: Docker, AWS ECS, Terraform
- **Development Tools**: Hot reload, linting, formatting

## 📚 Documentation

- [Database Setup Guide](README-DOCKER-SETUP.md) - Detailed database and deployment guide
- [Authentication Setup](AUTH_SETUP.md) - Auth configuration
- [Theme Migration](THEME_MIGRATION.md) - UI theme information

## 🛟 Troubleshooting

### Common Issues

1. **Database connection failed**:
   ```bash
   docker-compose ps postgres
   docker-compose logs postgres
   ```

2. **Port already in use**:
   ```bash
   # Check what's using the port
   lsof -i :5432  # PostgreSQL
   lsof -i :3001  # Backend
   lsof -i :5173  # Frontend
   ```

3. **Migration errors**:
   ```bash
   cd backend
   rm -rf database/migrations/*
   bun run db:generate
   bun run db:migrate
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
