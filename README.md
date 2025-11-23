# Loan Management Portal

A modern, full-featured loan management system built with React, TypeScript, and Vite. This application demonstrates professional authentication flows, role-based access control, and a polished user experience suitable for enterprise fintech applications.

## Features

### Authentication & Security
- **Email/Password Authentication** with comprehensive validation
- **Token-based Session Management** with automatic expiration (15 minutes)
- **Auto-refresh Tokens** when approaching expiry (2 minutes warning)
- **Password Strength Indicator** with real-time feedback
- **Secure Session Persistence** using localStorage
- **Protected Routes** requiring authentication

### Role-Based Access Control
- **Manager Role**: Full access to view all loans, approve/reject pending applications
- **Customer Role**: View only their own loans, request changes through managers
- Dynamic UI based on user permissions

### Dashboard Features
- **Real-time Statistics** showing total, pending, approved, and rejected loans
- **Live Search** with debounced input (300ms) for smooth performance
- **Status Filtering** to view loans by approval state
- **Loan Details Modal** with full information and actions
- **Responsive Design** that works on mobile, tablet, and desktop

### User Experience
- **Dark/Light Theme Toggle** with system preference detection
- **Toast Notifications** for all user actions and feedback
- **Loading Skeletons** for better perceived performance
- **Smooth Animations** and transitions throughout
- **Professional Color-coded Status Badges**
- **Clean, Modern UI** with excellent contrast and readability

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **React Router 6** - Client-side routing
- **Zustand** - Lightweight state management
- **CSS Variables** - Dynamic theming support

## Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will start at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Test Accounts

Use these credentials to explore different user roles:

**Manager Account:**
- Email: `manager@bank.com`
- Password: `12345678`
- Access: View all loans, approve/reject applications

**Customer Account:**
- Email: `user@bank.com`
- Password: `12345678`
- Access: View only personal loans

## Architecture Decisions

### State Management
I chose Zustand for state management because it's lightweight, has a simple API, and avoids the boilerplate of Redux. The app uses three separate stores:
- `useAuthStore` - User authentication and session management
- `useToastStore` - Global toast notifications
- `useThemeStore` - Theme preference persistence

This separation of concerns makes the codebase more maintainable and testable.

### Authentication Flow
The authentication system simulates a real-world token-based flow:
1. User logs in and receives a token with expiration timestamp
2. Token is stored in localStorage for persistence across sessions
3. A background service checks token expiry every 30 seconds
4. When token is close to expiring (2 minutes), it automatically refreshes
5. If refresh fails or token expires, user is logged out with notification

This approach balances security (short token lifetime) with user experience (automatic refresh prevents interruptions).

### Component Structure
Components follow a clear hierarchy:
- **Pages** (`Login`, `Register`, `Dashboard`) - Top-level routes
- **Shared Components** (`Button`, `Input`, `Modal`) - Reusable UI elements
- **Feature Components** (`Toast`, `ThemeToggle`, `StatusBadge`) - Specific functionality

All components are functional with hooks, avoiding class components for better readability.

### Form Validation
Rather than using a heavy library like Formik or React Hook Form, I implemented lightweight validation utilities in `/src/utils/validation.ts`. This keeps bundle size small while providing:
- Email format validation with regex
- Password strength checking (weak/medium/strong)
- Password confirmation matching
- Clear, user-friendly error messages

### Styling Approach
I used CSS with CSS variables instead of a UI library or CSS-in-JS for several reasons:
- Full control over styling and theming
- Excellent performance (no runtime cost)
- Easy theme switching via data attributes
- Smaller bundle size than component libraries

The theme system uses CSS variables that update based on `data-theme` attribute, making dark/light mode seamless.

### Mock API
The mock API in `/src/api/mockApi.ts` simulates network delays and backend behavior:
- Realistic delay times (300-800ms) for UI testing
- Role-based data filtering
- Stateful loan status updates
- Token refresh simulation

This makes it easy to develop and test without a real backend while maintaining realistic behavior.

## Project Structure

```
src/
├── api/              # Mock API layer
│   └── mockApi.ts
├── components/       # Reusable UI components
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── LoadingSkeleton.tsx
│   ├── Modal.tsx
│   ├── PasswordStrength.tsx
│   ├── StatusBadge.tsx
│   ├── ThemeToggle.tsx
│   ├── Toast.tsx
│   └── ToastContainer.tsx
├── hooks/            # Custom React hooks
│   └── useDebounce.ts
├── pages/            # Route components
│   ├── Dashboard.tsx
│   ├── Login.tsx
│   └── Register.tsx
├── store/            # State management
│   ├── index.ts      # Auth & Toast stores
│   └── themeStore.ts
├── types/            # TypeScript definitions
│   └── index.ts
├── utils/            # Helper functions
│   ├── storage.ts    # localStorage wrapper
│   ├── token.ts      # Token management
│   └── validation.ts # Form validation
├── App.tsx           # Root component with routing
├── main.tsx          # Application entry point
└── styles.css        # Global styles with theming
```

## Key Implementation Details

### Token Expiration & Refresh
The `TokenRefreshManager` component in `App.tsx` runs a timer every 30 seconds to check if the token is approaching expiration. If so, it calls the refresh endpoint to get a new token, ensuring users don't get logged out unexpectedly.

### Debounced Search
The dashboard uses a custom `useDebounce` hook to delay search API calls by 300ms after the user stops typing. This reduces unnecessary network requests and improves performance.

### Role-Based UI
The dashboard conditionally renders approve/reject buttons based on the user's role:
```typescript
{isManager && loan.status === 'Pending' && (
  <Button onClick={() => handleApprove(loan.id)}>Approve</Button>
)}
```

This ensures customers can't manipulate the UI to access restricted actions.

### Theme Persistence
The theme preference is saved to localStorage and applied on app initialization, respecting the user's choice across sessions. If no preference exists, the system checks for OS-level dark mode preference.

## Assumptions

- The mock API is sufficient for demonstration purposes
- Token refresh is simulated (in production, this would involve secure HTTP-only cookies)
- Customer ID filtering is simplified (production would use proper JWT claims)
- No backend validation (in production, all actions would be validated server-side)
- Single-page application with client-side routing (no SSR requirements)

## Future Enhancements

If extending this project, consider:
- Real backend integration with proper authentication
- Unit and integration tests with Vitest and React Testing Library
- Accessibility improvements (ARIA labels, keyboard navigation)
- Loan application form for customers
- Pagination or infinite scroll for large loan lists
- Export functionality (CSV, PDF reports)
- Email notifications for status changes
- Audit log for manager actions

## Performance Considerations

- Debounced search prevents excessive API calls
- Loading skeletons improve perceived performance
- CSS animations use GPU-accelerated properties
- Zustand's selector pattern prevents unnecessary re-renders
- Vite's code splitting reduces initial bundle size

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES2022+ features used
- CSS Grid and Flexbox for layouts
- No polyfills included (add if IE11 support needed)

---

Built with attention to detail and best practices. Ready for production deployment with a real backend.
