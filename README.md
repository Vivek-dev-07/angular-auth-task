# Angular Authentication Task

A simple Angular application demonstrating cookie-based authentication, protected routes, and state management using @ngrx/component-store.

## Features

- **Login Page**: Email/password authentication with validation
- **Cookie-based Authentication**: Secure token storage using ngx-cookie-service
- **Protected Routes**: Dashboard and List pages secured with AuthGuard
- **Dashboard**: Welcome message with user email and navigation
- **List Page**: Items fetched from API with loading and error states
- **State Management**: ComponentStore for managing list state
- **Lazy Loading**: List module loaded on-demand
- **Mock Backend**: HTTP interceptor simulating API endpoints

## Tech Stack

- Angular 16
- @ngrx/component-store (state management)
- ngx-cookie-service (authentication)
- RxJS (reactive programming)
- SCSS (styling)
- Jasmine/Karma (testing)

## Prerequisites

- Node.js (v16 or higher)
- npm (v8 or higher)

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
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

5. **Login credentials**
   - Email: Any valid email address (e.g., `user@example.com`)
   - Password: Any non-empty password

## Running Tests

```bash
# Run unit tests
npm test

# Run tests with coverage
ng test --code-coverage
```

## Build for Production

```bash
npm run build
# or
ng build --configuration production
```

## Project Structure

```
src/app/
├── guards/
│   └── auth.guard.ts           # Route protection
├── interceptors/
│   └── mock-backend.interceptor.ts  # Mock API endpoints
├── pages/
│   ├── login/                  # Login page component
│   └── dashboard/              # Dashboard component
├── features/
│   └── list/                   # Lazy-loaded list module
├── services/
│   ├── auth.service.ts         # Authentication logic
│   └── items.service.ts        # Items API service
├── stores/
│   └── item.store.ts           # ComponentStore for items
└── app-routing.module.ts       # Route configuration
```

## Architecture & Approach

### Authentication Flow
1. User submits login form with email and password
2. AuthService sends POST request to `/api/login` (mocked)
3. Response token and email are stored in browser cookies
4. User is redirected to the dashboard
5. AuthGuard protects dashboard and list routes by checking cookie presence
6. Logout clears cookies and redirects to login

### State Management
- **ComponentStore** manages the list page state (items, loading, error)
- Provides selectors for reactive UI updates
- Effects handle async operations (API calls)
- Centralized error handling

### Mock Backend
- HTTP interceptor simulates API responses
- `/api/login` - Returns fake JWT token
- `/api/items` - Returns mock item list
- 400ms delay simulates network latency

### Lazy Loading
- List module loaded only when user navigates to `/list`
- Reduces initial bundle size
- Improves application startup performance

### Best Practices Implemented
- Reactive forms with validation
- Route guards for security
- Separation of concerns (services, components, stores)
- TypeScript interfaces for type safety
- RxJS operators for data transformation
- SCSS for maintainable styling
- Unit tests for services

## API Endpoints (Mocked)

### POST /api/login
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
  "token": "fake-jwt-token",
  "user": {
    "email": "user@example.com"
  }
}
```

### GET /api/items
**Response:**
```json
[
  { "id": 1, "name": "Item 1", "description": "Description 1" },
  { "id": 2, "name": "Item 2", "description": "Description 2" },
  { "id": 3, "name": "Item 3", "description": "Description 3" }
]
```

## Future Enhancements

- Angular Material UI components
- Real backend integration
- Token refresh mechanism
- Role-based access control
- Pagination for items list
- Search and filter functionality
- E2E tests with Cypress or Playwright

## License

MIT

## Author

Created for Angular interview task demonstration.
