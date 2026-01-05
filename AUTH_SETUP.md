# JWT Authentication Setup

## Overview
This project now includes a complete JWT authentication flow connecting the frontend and backend.

## Backend Features

### Authentication Endpoints
- `POST /api/auth/login` - User login with username/password
- `GET /api/auth/me` - Get current user information (requires auth)
- `POST /api/auth/verify` - Verify JWT token validity
- `GET /api/auth/demo-users` - Get demo users (development only)

### Protected Endpoints
All the following endpoints now require authentication:
- `GET /api/outlets`
- `GET /api/products` 
- `GET /api/sales`
- `GET /api/stock`
- `GET /api/reports`

### Demo Users
For testing purposes, the following demo users are available:

| Username | Password | Role    | Email              |
|----------|----------|---------|-------------------|
| admin    | password | admin   | admin@simba.com   |
| manager  | password | manager | manager@simba.com |
| user     | password | user    | user@simba.com    |

## Frontend Features

### Updated Components
- **Login Page**: Now uses username instead of email, includes demo user info
- **API Utils**: Updated to work with local backend at `http://localhost:4001`
- **Authentication**: JWT tokens stored in encrypted cookies
- **Protected Routes**: All routes require authentication

### New Routes
- `/chat` - Basic chat interface
- `/data` - Data dashboard with filtering and tables
- `/dashboard` - Main dashboard (existing)

## Setup Instructions

### Backend
1. Navigate to backend directory: `cd backend`
2. Install dependencies: `bun install`
3. Copy environment file: `cp .env.example .env`
4. Update JWT_SECRET in `.env` file
5. Start development server: `bun run dev`
6. Backend runs on `http://localhost:4001`

### Frontend  
1. Navigate to frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
4. Frontend runs on `http://localhost:4000`

## Testing Authentication

1. Start both backend and frontend servers
2. Navigate to `http://localhost:4000`
3. Use any of the demo credentials to login:
   - Username: `admin`, Password: `password`
   - Username: `manager`, Password: `password`  
   - Username: `user`, Password: `password`

## API Usage

### Login Request
```bash
curl -X POST http://localhost:4001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "password"}'
```

### Authenticated Request
```bash
curl -X GET http://localhost:4001/api/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Security Features

- JWT tokens with expiration (24h default)
- Password hashing with bcrypt
- CORS protection
- Helmet security headers
- Protected routes middleware
- Role-based access control ready

## Next Steps

- Connect to real database instead of hardcoded users
- Add user registration endpoint
- Implement password reset functionality
- Add refresh token mechanism
- Add rate limiting for auth endpoints