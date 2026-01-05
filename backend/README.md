# Simba Beer Backend API

A Bun + Express.js backend API for the Simba Beer internal dashboard system.

## Features

- ⚡ **Bun Runtime** - Fast JavaScript runtime and package manager
- 🚀 **Express.js** - Web framework for Node.js
- 🗄️ **PostgreSQL** - Database with connection pooling
- 🛡️ **Security** - Helmet, CORS, rate limiting
- 📝 **Logging** - Structured logging with different levels
- 🔧 **Configuration** - Environment-based configuration
- 🏥 **Health Checks** - Built-in health monitoring

## Quick Start

### Prerequisites
- [Bun](https://bun.sh/) installed
- PostgreSQL database running
- Node.js 18+ (for compatibility)

### Installation

```bash
# Install dependencies
bun install

# Copy environment file
cp .env.example .env

# Edit environment variables
nano .env
```

### Database Setup

```bash
# Create database and run schema
cd database
psql -U postgres -c "CREATE DATABASE simba_beer_db;"
psql -U postgres -c "CREATE USER simba_app_user WITH PASSWORD 'your_password';"
psql -U postgres -c "GRANT ALL PRIVILEGES ON DATABASE simba_beer_db TO simba_app_user;"

# Run database setup
psql -U simba_app_user -d simba_beer_db -f setup.sql
```

### Development

```bash
# Start development server with hot reload
bun run dev

# Build for production
bun run build

# Start production server
bun run start

# Run linting
bun run lint
```

## API Endpoints

### Health & Info
- `GET /` - API information
- `GET /api/health` - Health check with system metrics
- `GET /api/info` - System information

### Test Endpoints
- `GET /api/test` - Test GET endpoint
- `POST /api/test` - Test POST endpoint

### Placeholder Endpoints (To be implemented)
- `GET /api/outlets` - Outlet management
- `GET /api/products` - Product catalog
- `GET /api/sales` - Sales transactions
- `GET /api/stock` - Inventory management
- `GET /api/reports` - Business reports

## Project Structure

```
backend/
├── src/
│   ├── lib/
│   │   ├── config.ts      # Configuration management
│   │   ├── database.ts    # Database connection & utilities
│   │   └── logger.ts      # Logging utilities
│   ├── routes/
│   │   └── api.ts         # API routes
│   └── index.ts           # Main server file
├── database/
│   ├── schema.sql         # Database schema
│   ├── sample_data.sql    # Sample data
│   ├── views_and_functions.sql # Database views & functions
│   ├── setup.sql          # Complete setup script
│   └── README.md          # Database documentation
├── .env.example           # Environment template
├── package.json           # Dependencies & scripts
├── tsconfig.json          # TypeScript configuration
└── README.md              # This file
```

## Configuration

Key environment variables:

```env
# Server
PORT=4001
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=simba_beer_db
DB_USER=simba_app_user
DB_PASSWORD=your_secure_password

# CORS
CORS_ORIGIN=http://localhost:4000
CORS_CREDENTIALS=true

# Logging
LOG_LEVEL=info
```

## Database Integration

The backend includes:
- **Connection pooling** for efficient database usage
- **Transaction support** for data consistency
- **Query helpers** for common database operations
- **Health checks** to monitor database connectivity

### Database Utilities

```typescript
import { query, transaction } from './lib/database.js';

// Simple query
const result = await query('SELECT * FROM outlets');

// Transaction
await transaction(async (client) => {
  await client.query('INSERT INTO ...');
  await client.query('UPDATE ...');
});
```

## Logging

Structured logging with different levels:

```typescript
import { logger } from './lib/logger.js';

logger.info('Server started');
logger.warn('Database connection slow');
logger.error('Failed to process request', { error: err.message });
logger.debug('Debug information', { data: someData });
```

## Error Handling

- **Global error handler** catches unhandled errors
- **404 handler** for unknown routes
- **Graceful shutdown** on process termination
- **Database connection recovery**

## Development

### Hot Reload
The development server uses Bun's built-in watch mode for instant reloading on file changes.

### Linting
ESLint configuration with TypeScript support and recommended rules.

### Type Safety
Full TypeScript support with strict configuration for better code quality.

## Production Deployment

### Build Process
```bash
bun run build
```

### Environment Setup
- Set `NODE_ENV=production`
- Configure production database
- Set secure CORS origins
- Enable SSL for database connections

### Process Management
Consider using PM2 or similar for process management:

```bash
# Install PM2
npm install -g pm2

# Start with PM2
pm2 start dist/index.js --name simba-api

# Monitor
pm2 monit
```

## Security

- **Helmet.js** for security headers
- **CORS** configuration for cross-origin requests
- **Rate limiting** to prevent abuse
- **Input validation** (to be implemented)
- **SQL injection protection** via parameterized queries

## Monitoring

- Health check endpoint with system metrics
- Structured logging for monitoring tools
- Database connection monitoring
- Memory usage tracking

## Next Steps

1. **Authentication** - JWT-based authentication system
2. **API Routes** - Implement CRUD operations for all entities
3. **Validation** - Input validation and sanitization
4. **File Upload** - Handle Excel file uploads for data import
5. **Real-time Features** - WebSocket support for live updates
6. **Caching** - Redis integration for performance
7. **Testing** - Unit and integration tests
8. **Documentation** - OpenAPI/Swagger documentation

## Support

For questions about the backend:
1. Check this README for common scenarios
2. Review the database documentation in `database/README.md`
3. Check the API endpoints in `src/routes/api.ts`
4. Contact the development team for complex requirements