# Simba Beer Internal Dashboard - Login Page

## Overview
This is the login page for the Simba Beer internal dashboard, designed to match the https://app.simbabeer.com/ design language while maintaining the Simba Beer brand identity.

## Design Features

### Layout
- **Split-screen design** on desktop (branding left, login form right)
- **Card-based login form** with shadow and Simba Red accent border
- **Responsive design** that adapts to mobile devices
- **Clean, minimal interface** focused on user authentication

### Branding Elements
- **Simba Red** (#EE202E) - Primary accent color
- **Simba Yellow** (#FFCF01) - Accent divider under logo
- **Simba Beige** (#DAC1A4) - Background for info cards
- **Typography**: Druk Wide for headings, Stolzl for body text

### Form Components
- Email input field with validation
- Password input field
- "Remember me" checkbox
- "Forgot password?" link
- Login button with Simba Red background
- Support contact link

### Left Side Content (Desktop)
- **Hero headline**: "Your Data, Secure & Actionable"
- **Description**: Dashboard value proposition
- **Feature card**: "Generate Quick Reports" with icon
- Uses beige background for visual interest

## File Structure

```
src/
├── pages/
│   └── Login.tsx          # Main login page component
├── App.tsx                # Renders Login component
└── index.css              # Simba theme styles
```

## Usage

### Running the Application
```bash
cd frontend
npm run dev
```

The login page will be displayed at the root URL (http://localhost:4000)

### Form Functionality
Currently, the login form logs credentials to the console. To integrate with your backend:

```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, rememberMe })
    });
    
    if (response.ok) {
      const data = await response.json();
      // Handle successful login
      // Store token, redirect to dashboard, etc.
    }
  } catch (error) {
    // Handle error
  }
};
```

## Design Specifications

### Colors
- **Form Background**: White (#FFFFFF)
- **Border Accent**: Simba Red (#EE202E) - 4px top border
- **Buttons**: Simba Red with hover state
- **Links**: Simba Red with underline on hover
- **Text**: Gray-700 for labels, Gray-600 for helper text

### Typography
- **Logo/Headings**: Druk Wide, Uppercase, Simba Red
- **Body Text**: Stolzl, Regular weight
- **Form Labels**: Stolzl, Medium weight
- **Button Text**: Druk Wide, Uppercase

### Spacing
- **Form Container**: max-w-md (448px)
- **Card Padding**: 3rem (48px) on desktop, 2rem (32px) on mobile
- **Input Height**: Standard DaisyUI input height
- **Button Height**: 3.5rem (56px)

### Shadows
- **Card Shadow**: shadow-2xl (large elevation shadow)
- Creates depth and separation from background

## Features

### Responsive Design
- **Desktop (lg+)**: Two-column layout with branding
- **Tablet/Mobile**: Single column, login form centered
- **Mobile branding**: Simplified tagline below form

### Accessibility
- Proper label associations with input fields
- Focus states on all interactive elements
- Semantic HTML structure
- ARIA labels where needed

### Form Validation
- Email field: type="email" with required attribute
- Password field: type="password" with required attribute
- Browser-native validation triggers on submit

## Customization

### Adding Form Validation
Install a validation library like Zod or Yup:

```bash
npm install zod
```

Then add validation:

```tsx
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});
```

### Adding Loading States
```tsx
const [isLoading, setIsLoading] = useState(false);

// In handleSubmit:
setIsLoading(true);
// ... login logic
setIsLoading(false);

// Button:
<button 
  type="submit" 
  disabled={isLoading}
  className="btn w-full bg-simba-red hover:bg-simba-red/90 text-white border-none font-druk uppercase tracking-wider text-lg h-14"
>
  {isLoading ? 'Logging in...' : 'Login'}
</button>
```

### Adding Error Messages
```tsx
const [error, setError] = useState('');

// Display error:
{error && (
  <div className="alert alert-error">
    <span className="font-stolzl">{error}</span>
  </div>
)}
```

## Integration Points

### Backend API Endpoints
- `POST /api/login` - Authentication
- `POST /api/reset-password` - Password reset
- `GET /api/user` - Get user profile after login

### Authentication Flow
1. User enters credentials
2. Form validates input
3. POST request to login endpoint
4. Receive JWT token or session ID
5. Store authentication token
6. Redirect to dashboard

### Token Storage
Consider using:
- **localStorage**: Simple, persists across sessions
- **sessionStorage**: Clears when browser closes
- **httpOnly cookies**: More secure, set by server

## Next Steps

1. **Add Authentication Logic**: Connect to your backend API
2. **Add Password Reset Page**: Create `/reset-password` route
3. **Add Form Validation**: Client-side validation with error messages
4. **Add Loading States**: Show spinner during login
5. **Add Error Handling**: Display server errors gracefully
6. **Add Remember Me Functionality**: Implement token persistence
7. **Add Dashboard**: Create authenticated dashboard views
8. **Add Protected Routes**: Implement route guards

## Support

For login issues or access requests:
- Email: info@simbabeer.com
- Update the support link in Login.tsx as needed

## Brand Consistency

This login page maintains the Simba Beer design language:
- ✅ Simba Red as primary accent
- ✅ Druk Wide for headings
- ✅ Stolzl for body text
- ✅ Clean, professional aesthetic
- ✅ Matches app.simbabeer.com design
- ✅ Mobile-responsive
- ✅ Accessible and user-friendly

---

**Status**: ✅ Ready for authentication integration
**Design Source**: https://app.simbabeer.com/
**Last Updated**: December 9, 2025
