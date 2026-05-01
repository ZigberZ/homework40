# TaskNest - Setup Guide

## Quick Start

### 1. Backend Setup

```bash
cd backend
npm install
```

#### Database Setup
1. Install PostgreSQL on your system
2. Create a database named `tasknest`
3. Update the `.env` file with your database credentials

#### Environment Variables (.env)
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/tasknest?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-change-in-production"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"
PORT=3000
NODE_ENV=development
```

#### Database Migration
```bash
npx prisma migrate dev --name init
npx prisma generate
```

#### Start Backend
```bash
npm run start:dev
```

The backend will start on `http://localhost:3000`

### 2. Frontend Setup

```bash
cd frontend
npm install
```

#### Environment Variables (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

#### Start Frontend
```bash
npm run dev
```

The frontend will start on `http://localhost:3001`

## Testing the Application

### 1. Create Test Users

**Admin User:**
- Email: `admin@test.com`
- Password: `admin123`
- Role: Will be set to USER initially, you can update in database

**Regular User:**
- Email: `user@test.com`
- Password: `user123`

### 2. Test Authentication Flow

1. Navigate to `http://localhost:3001/register`
2. Create a new account
3. Try to access `http://localhost:3001/dashboard` - should redirect to login
4. Login with your credentials
5. Access dashboard - should work now
6. Try to access `http://localhost:3001/login` - should redirect to dashboard

### 3. Test Board Management

**As ADMIN user:**
- Can create new boards
- Can edit board titles
- Can delete boards
- Can manage all tasks

**As USER user:**
- Can view all boards
- Can create, edit, delete their own tasks
- Cannot create/delete boards

### 4. Test Task Management

1. Create a board (as ADMIN)
2. Navigate to the board
3. Create tasks in different statuses
4. Move tasks between columns
5. Edit task details
6. Delete tasks

## API Testing

You can test the API endpoints directly:

### Authentication
```bash
# Register
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{"email":"test@example.com","password":"password123"}'

# Get current user
curl -X GET http://localhost:3000/auth/me \
  -b cookies.txt
```

### Boards
```bash
# Get all boards
curl -X GET http://localhost:3000/boards \
  -b cookies.txt

# Create board (ADMIN only)
curl -X POST http://localhost:3000/boards \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{"title":"Test Board"}'
```

## Common Issues

### CORS Errors
Make sure the backend CORS is configured correctly:
```typescript
// main.ts
app.enableCors({
  origin: 'http://localhost:3001',
  credentials: true,
});
```

### Database Connection
- Ensure PostgreSQL is running
- Check database URL in `.env`
- Run `npx prisma migrate dev` to create tables

### TypeScript Errors
- Run `npm install` in both directories
- Run `npx prisma generate` in backend
- Restart your IDE if type errors persist

### Port Conflicts
- Backend uses port 3000
- Frontend uses port 3001
- Change ports in `.env` files if needed

## Development Tips

### Backend Development
```bash
# Watch mode
npm run start:dev

# Build for production
npm run build
npm run start:prod
```

### Frontend Development
```bash
# Development server
npm run dev

# Build for production
npm run build
npm start
```

### Database Management
```bash
# Reset database
npx prisma migrate reset

# View database
npx prisma studio
```

## Production Deployment

### Backend
1. Set production environment variables
2. Build the application: `npm run build`
3. Run: `npm run start:prod`

### Frontend
1. Set production environment variables
2. Build: `npm run build`
3. Deploy the `.next` folder

## Security Notes

- Change JWT secrets in production
- Use HTTPS in production
- Set secure cookie flags in production
- Validate all inputs
- Implement rate limiting
- Use environment variables for sensitive data
