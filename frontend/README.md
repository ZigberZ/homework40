# TaskNest Frontend

## Installation

```bash
npm install
```

## Running the app

```bash
# development
npm run dev

# production build
npm run build
npm start
```

## Project Structure

```
app/
  (auth)/               # Authentication routes group
    login/
    register/
  (protected)/          # Protected routes group
    dashboard/
    boards/[id]/
  layout.tsx           # Root layout
  globals.css          # Global styles
components/
  Navbar.tsx           # Navigation component
  BoardCard.tsx        # Board card component
  TaskCard.tsx         # Task card component
lib/
  api.ts               # API client with credentials
  auth.ts              # Type definitions
middleware.ts          # Route protection middleware
```

## Features

### Authentication
- User registration and login
- JWT token management via HTTP-only cookies
- Protected routes with middleware
- Automatic token refresh

### Dashboard
- Display all boards for authenticated users
- Role-based functionality (ADMIN can create/delete boards)
- Real-time board management

### Board Management
- Kanban-style task organization
- Three status columns: TODO, IN_PROGRESS, DONE
- Task creation, editing, and deletion
- Role-based task permissions

### Role-Based Access Control
- **ADMIN**: Can create, edit, and delete boards
- **USER**: Can view boards and manage their own tasks

## Environment Variables

Create `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## API Integration

All API requests include credentials for cookie-based authentication:

```typescript
const response = await fetch(`${BASE_URL}${endpoint}`, {
  credentials: 'include', // Important for cookies
  headers: {
    'Content-Type': 'application/json',
  },
})
```

## Security Features

- HTTP-only cookies for JWT tokens
- Protected routes middleware
- Role-based access control
- Input validation on both client and server
- CORS configuration with credentials support
