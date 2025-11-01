# Angular Authentication Task - Setup & Architecture

## Project Overview
This is a complete Angular application demonstrating authentication, routing guards, lazy loading, and state management using Component Store.

## Features Implemented
✅ Cookie-based authentication using ngx-cookie-service  
✅ Login page with reactive forms and validation  
✅ Protected routes using AuthGuard  
✅ Dashboard with user email display  
✅ Lazy-loaded List module  
✅ Component Store for state management (loading/error states)  
✅ Mock backend interceptor for API simulation  
✅ Responsive UI with styled components  
✅ Logout functionality  

## Tech Stack
- **Angular**: v16.2.12
- **State Management**: @ngrx/component-store v16
- **Authentication**: ngx-cookie-service v16
- **Forms**: Reactive Forms
- **Routing**: Angular Router with Guards
- **HTTP**: HttpClient with Interceptors

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm (v8 or higher)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd angular-auth-task
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm start
   # or
   ng serve
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200`

### Test Credentials
The mock backend accepts any email/password combination. Just enter:
- **Email**: any valid email format (e.g., `test@example.com`)
- **Password**: any value

## Project Structure

```
src/app/
├── guards/
│   └── auth.guard.ts              # Route protection guard
├── interceptors/
│   └── mock-backend.interceptor.ts # Mock API endpoints
├── pages/
│   ├── login/                     # Login page component
│   └── dashboard/                 # Dashboard page component
├── features/
│   └── list/                      # Lazy-loaded list module
├── services/
│   ├── auth.service.ts            # Authentication service
│   └── items.service.ts           # Items API service
├── stores/
│   └── item.store.ts              # Component Store for items
└── app-routing.module.ts          # Main routing configuration
```

## Architecture & Design Decisions

### 1. **Authentication Flow**
- Cookie-based token storage using `ngx-cookie-service`
- `AuthService` manages login, logout, and authentication state
- `AuthGuard` protects dashboard and list routes
- Automatic redirect to login for unauthenticated users

### 2. **State Management**
- Used `@ngrx/component-store` for the list page
- Centralized state for items, loading, and error states
- Reactive patterns with RxJS observables
- Clean separation of concerns (updaters, selectors, effects)

### 3. **Lazy Loading**
- List module is lazy-loaded for better performance
- Reduces initial bundle size
- Only loads when user navigates to `/list`

### 4. **Mock Backend**
- HTTP interceptor simulates real API behavior
- Endpoints:
  - `POST /api/login` - Returns token and user data
  - `GET /api/items` - Returns list of items
- Adds realistic 400ms delay to simulate network latency

### 5. **Modular Design**
- Feature-based folder structure
- Reusable services with dependency injection
- Component-level providers for stores
- Separation of concerns (services, guards, interceptors)

## Available Scripts

```bash
# Development server
npm start

# Build for production
npm run build

# Run unit tests
npm test

# Run linting
npm run lint
```

## Routes

| Route | Description | Protected |
|-------|-------------|-----------|
| `/login` | Login page | No |
| `/dashboard` | User dashboard | Yes |
| `/list` | Items list (lazy-loaded) | Yes |
| `/` | Redirects to login | No |

## Key Components

### AuthService
- `login(email, password)`: Authenticates user and stores token in cookies
- `logout()`: Clears cookies and redirects to login
- `isAuthenticated()`: Checks if user has valid token
- `getUserEmail()`: Retrieves stored user email

### ItemStore (Component Store)
- **State**: `{ items: Item[], loading: boolean, error: string | null }`
- **Selectors**: `items$`, `loading$`, `error$`
- **Effects**: `loadItems()` - Fetches items from API with error handling

### AuthGuard
- Implements `CanActivate` interface
- Checks authentication before route activation
- Redirects to `/login` if not authenticated

## Browser Compatibility
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Future Enhancements
- [ ] Add unit tests for all components and services
- [ ] Implement refresh token mechanism
- [ ] Add loading spinner component
- [ ] Integrate real backend API
- [ ] Add error boundary for global error handling
- [ ] Implement role-based access control
- [ ] Add form field animations
- [ ] Session timeout handling

## License
MIT

## Author
Developed as part of Angular interview task demonstration.
