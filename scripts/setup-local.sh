#!/bin/bash

# Local development setup script
set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Functions
log_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

log_warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    log_error "Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    log_error "Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

log_info "Setting up local development environment..."

# Create .env file if it doesn't exist
if [ ! -f backend/.env ]; then
    log_info "Creating backend/.env file from example..."
    cp backend/.env.example backend/.env
    log_warn "Please update backend/.env with your configuration"
fi

# Start PostgreSQL with pgvector
log_info "Starting PostgreSQL with pgvector..."
docker-compose up -d postgres

# Wait for PostgreSQL to be ready
log_info "Waiting for PostgreSQL to be ready..."
sleep 10

# Check if PostgreSQL is ready
until docker-compose exec postgres pg_isready -U simba_app_user -d simba_beer_db; do
    log_info "Waiting for PostgreSQL..."
    sleep 2
done

log_info "PostgreSQL is ready!"

# Install backend dependencies
log_info "Installing backend dependencies..."
cd backend
if command -v bun &> /dev/null; then
    bun install
else
    npm install
fi

# Run database migrations
log_info "Running database migrations..."
if command -v bun &> /dev/null; then
    bun run db:migrate
else
    npm run db:migrate
fi

cd ..

log_info "Local development environment is ready!"
log_info ""
log_info "To start the development servers:"
log_info "  Backend: cd backend && bun run dev (or npm run dev)"
log_info "  Frontend: cd frontend && npm run dev"
log_info ""
log_info "Database connection details:"
log_info "  Host: localhost"
log_info "  Port: 5432"
log_info "  Database: simba_beer_db"
log_info "  Username: simba_app_user"
log_info "  Password: dev_password"
log_info ""
log_info "Optional pgAdmin: http://localhost:5050"
log_info "  Email: admin@example.com"
log_info "  Password: admin"