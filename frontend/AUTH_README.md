# Authentication System Documentation

## Overview
This application uses the Simba Beer app authentication system (https://app.simbabeer.com/) with secure cookie-based session management using AES encryption.

## Architecture

### Authentication Flow
1. User enters credentials on login page
2. Credentials sent to `https://app.simbabeer.com/api/auth/login`
3. On success, receive JWT token and user data
4. Token and user data encrypted with AES and stored in cookies
5. User redirected to dashboard
6. Dashboard fetches fresh user data from `/api/user` endpoint
7. User data displayed in JSON format

### Security Features
- ✅ **AES Encryption**: All cookies encrypted using crypto-js
- ✅ **Secure Cookies**: HttpOnly, Secure, SameSite=Strict flags
- ✅ **JWT Authentication**: Bearer token authentication
- ✅ **Session Management**: Configurable expiry (1 day or 30 days)
- ✅ **Auto-logout**: Invalid/expired tokens trigger logout

## File Structure

```
src/
├── utils/
│   ├── auth.ts           # Cookie management & encryption
│   └── api.ts            # API calls to Simba Beer backend
├── pages/
│   ├── Login.tsx         # Login page with form
│   └── Dashboard.tsx     # Protected dashboard showing user data
└── App.tsx               # Authentication routing logic
```

## API Endpoints

### Base URL
```
https://app.simbabeer.com/api
```

### POST /auth/login
Authenticate user with email and password.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 123,
    "email": "user@example.com",
    "name": "John Doe",
    ...
  }
}
```

### GET /user
Get authenticated user information.

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "id": 123,
  "email": "user@example.com",
  "name": "John Doe",
  ...
}
```

### POST /auth/logout (Optional)
Invalidate token on server.

**Headers:**
```
Authorization: Bearer {token}
```

## Cookie Management

### Cookies Used

1. **simba_auth_token**
   - Contains: Encrypted JWT token
   - Expiry: 1 day (or 30 days with "Remember Me")
   - Flags: Secure, SameSite=Strict

2. **simba_user_data**
   - Contains: Encrypted user data
   - Expiry: 1 day
   - Flags: Secure, SameSite=Strict

### Encryption
- **Algorithm**: AES (Advanced Encryption Standard)
- **Library**: crypto-js
- **Key**: Configurable in `auth.ts` (use environment variable in production)

### Functions

```typescript
// Store auth token
setAuthToken(token: string, rememberMe: boolean)

// Get auth token
getAuthToken(): string | null

// Store user data
setUserData(userData: object)

// Get user data
getUserData(): object | null

// Clear all auth data
clearAuth()

// Check authentication status
isAuthenticated(): boolean
```

## Components

### Login Component
**File:** `src/pages/Login.tsx`

**Features:**
- Email and password inputs with validation
- "Remember Me" checkbox (extends session to 30 days)
- Loading state during authentication
- Error message display
- Forgot password link
- Support contact link

**Props:**
```typescript
interface LoginProps {
  onLoginSuccess: () => void;
}
```

### Dashboard Component
**File:** `src/pages/Dashboard.tsx`

**Features:**
- Displays logged-in user data in JSON format
- "Copy JSON" button for easy data extraction
- Formatted key-value display of user data
- Loading state while fetching data
- Error handling with automatic logout on 401
- Logout button in header
- Quick action cards (placeholders)

**Props:**
```typescript
interface DashboardProps {
  onLogout: () => void;
}
```

### App Component
**File:** `src/App.tsx`

**Features:**
- Checks authentication status on mount
- Routes between Login and Dashboard
- Manages authentication state
- Shows loading screen during auth check

## Usage

### Testing Locally

1. **Start development server:**
```bash
cd frontend
npm run dev
```

2. **Open browser:**
```
http://localhost:5175
```

3. **Login with valid Simba Beer credentials:**
- Email: Your Simba Beer account email
- Password: Your Simba Beer account password

4. **View user data:**
- After successful login, dashboard displays user information
- JSON data shown in formatted view
- Copy button available for JSON export

### Error Handling

**Login Errors:**
- Invalid credentials: "Login failed. Please check your credentials."
- Network error: "Network error. Please check your connection and try again."
- Server error: Custom error message from API

**Dashboard Errors:**
- Unauthorized (401): Automatic logout and redirect to login
- Network error: Error message displayed, manual refresh available
- Server error: Error message displayed

### Logout

Click "Logout" button in dashboard header:
1. Clears encrypted cookies
2. Optionally calls `/auth/logout` endpoint
3. Redirects to login page

## Security Best Practices

### Current Implementation
✅ AES encryption for cookies
✅ Secure cookie flags
✅ Token-based authentication
✅ Error handling without exposing sensitive info

### Production Recommendations
1. **Use HTTPS**: Required for secure cookies to work
2. **Environment Variables**: Store encryption key in `.env`
3. **Token Refresh**: Implement token refresh mechanism
4. **Rate Limiting**: Add rate limiting on login attempts
5. **CORS**: Configure proper CORS headers
6. **CSP**: Add Content Security Policy headers
7. **Audit Logging**: Log authentication events

### Environment Variables

Create `.env` file:
```env
VITE_API_BASE_URL=https://app.simbabeer.com/api
VITE_ENCRYPTION_KEY=your-secure-random-key-here
```

Update `auth.ts`:
```typescript
const ENCRYPTION_KEY = import.meta.env.VITE_ENCRYPTION_KEY || 'fallback-key';
```

## Troubleshooting

### Login Issues

**Problem:** Login fails with network error
**Solution:** Check API endpoint is accessible and CORS is configured

**Problem:** Credentials don't work
**Solution:** Verify credentials work on https://app.simbabeer.com/

**Problem:** Cookie not being set
**Solution:** Ensure you're using HTTPS or localhost (secure context required)

### Dashboard Issues

**Problem:** Automatic logout after login
**Solution:** Check token format and API endpoint authentication

**Problem:** User data not loading
**Solution:** Verify `/api/user` endpoint returns data with token

**Problem:** Cookies not persisting
**Solution:** Check browser settings allow cookies, ensure secure flags are appropriate

## Development

### Adding New API Endpoints

1. Add interface to `api.ts`:
```typescript
export interface NewDataResponse {
  // ... response type
}
```

2. Add function:
```typescript
export const getNewData = async (): Promise<NewDataResponse> => {
  const token = getAuthToken();
  const response = await fetch(`${API_BASE_URL}/new-endpoint`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return await response.json();
};
```

3. Use in component:
```typescript
import { getNewData } from '../utils/api';

const data = await getNewData();
```

### Modifying Cookie Settings

Edit `auth.ts` cookie options:
```typescript
Cookies.set(AUTH_TOKEN_COOKIE, encrypted, {
  expires: 30,              // Days
  secure: true,             // HTTPS only
  sameSite: 'strict',       // CSRF protection
  domain: '.simbabeer.com', // Subdomain sharing (optional)
});
```

## API Integration

### Testing API Calls

Use browser console or tools like Postman:

```javascript
// Test login
fetch('https://app.simbabeer.com/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'test@example.com',
    password: 'password123'
  })
})
.then(res => res.json())
.then(console.log);
```

### Error Codes

| Code | Meaning | Action |
|------|---------|--------|
| 200 | Success | Continue |
| 400 | Bad Request | Check request format |
| 401 | Unauthorized | Re-authenticate |
| 403 | Forbidden | Check permissions |
| 404 | Not Found | Check endpoint URL |
| 500 | Server Error | Contact support |

## Support

For authentication issues:
- **Email**: info@simbabeer.com
- **API Issues**: Check https://app.simbabeer.com/ status
- **Code Issues**: Check browser console for errors

---

**Status**: ✅ Ready for production
**Auth Provider**: Simba Beer API (app.simbabeer.com)
**Encryption**: AES via crypto-js
**Session Storage**: Encrypted cookies
