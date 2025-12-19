# Project Architecture

## Overview

RechargeHub is built with a modern, scalable architecture optimized for desktop-first experiences. The application follows a component-based architecture with clear separation of concerns.

## Architecture Layers

### 1. Presentation Layer (`/src/pages`, `/src/components`)

**Pages**: Route-level components that compose layouts and components
- Landing pages
- Dashboard pages
- Auth pages

**Components**: Reusable UI components
- `ui/`: Base components (Button, Card, Dialog, etc.)
- `layout/`: Layout components (Sidebar, HeaderBar)
- `recharge/`: Recharge-specific components
- `payments/`: Payment-specific components

### 2. State Management (`/src/stores`)

Uses Zustand for global state management:

- **authStore**: User authentication state
- **rechargeStore**: Recharge workflow state
- **sidebarStore**: UI state (sidebar collapse)

### 3. Service Layer (`/src/services`)

API abstraction layer using Axios:

- **api.js**: Axios instance with interceptors
- **auth.js**: Authentication services
- **recharge.js**: Recharge services
- **plans.js**: Plan management services
- **payments.js**: Payment processing services
- **history.js**: Transaction history services
- **support.js**: Support ticket services

### 4. Configuration (`/src/config`)

Static configuration and constants:

- **operators.js**: Operator definitions and circles

### 5. Utilities (`/src/utils`)

Helper functions and utilities:

- **cn.js**: Classname utility (classnames wrapper)

## Data Flow

```
User Action → Component → Service → API → Backend
                ↓
            State Store → Component Update → UI Re-render
```

## Component Hierarchy

```
App
├── BrowserRouter
    ├── Routes
        ├── LandingPage
        ├── AuthLayout
        │   ├── Login
        │   └── Signup
        └── DashboardLayout
            ├── Sidebar
            ├── HeaderBar
            └── Outlet (Pages)
                ├── MobileRecharge
                ├── DTHRecharge
                ├── Plans
                ├── Payments
                ├── Checkout
                ├── History
                ├── Profile
                └── Support
```

## State Management Strategy

### Global State (Zustand)
- Authentication state
- Recharge workflow state
- UI preferences (sidebar state)

### Local State (React useState)
- Form inputs
- Component-specific UI state
- Temporary data

### Server State (Future: React Query)
- API responses
- Cached data
- Background refetching

## Routing Strategy

- **Public Routes**: Landing, Auth pages
- **Protected Routes**: All dashboard routes (require authentication)
- **Nested Routes**: Dashboard layout wraps all protected routes

## Styling Strategy

- **Tailwind CSS**: Utility-first CSS
- **Custom Theme**: Extended Tailwind config with brand colors
- **Component Styles**: Scoped within components
- **Global Styles**: `/src/styles/index.css`

## Performance Optimizations

1. **Code Splitting**: Route-based code splitting (React.lazy)
2. **Lazy Loading**: Heavy components loaded on demand
3. **Memoization**: React.memo for expensive components
4. **Virtual Scrolling**: For large lists (future)
5. **Image Optimization**: Lazy loading images

## Security Considerations

1. **Token Management**: Stored in Zustand with persistence
2. **API Interceptors**: Automatic token refresh
3. **Input Validation**: Client-side validation
4. **XSS Protection**: React's built-in escaping
5. **CSRF Protection**: Backend responsibility

## Future Enhancements

1. **React Query**: For server state management
2. **Error Boundaries**: Better error handling
3. **PWA Support**: Offline capabilities
4. **Internationalization**: Multi-language support
5. **Theme System**: Dark mode support
6. **Analytics**: User behavior tracking
7. **A/B Testing**: Feature experimentation

