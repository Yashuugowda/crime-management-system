# Authentication System

A modern, full-stack authentication system built with Next.js, PostgreSQL, and Prisma. Features include user signup, email verification with OTP, secure login, password reset, and role-based access control.

## Features

✅ **User Signup** (USER role only)  
✅ **Email Verification with OTP** (6-digit, 10-minute expiry)  
✅ **Secure Login** with JWT authentication  
✅ **Forgot Password** functionality  
✅ **Reset Password** with OTP verification  
✅ **Role-Based Access Control** (USER, POLICE, ADMIN)  
✅ **Password Hashing** with bcrypt  
✅ **HttpOnly Cookies** for JWT storage  
✅ **Modern UI** with Tailwind CSS  
✅ **PostgreSQL** with Prisma ORM  

## Tech Stack

- **Frontend**: React + Next.js (App Router)
- **Backend**: Node.js + Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT + bcrypt
- **Email**: Nodemailer (Gmail SMTP)
- **Styling**: Tailwind CSS

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (running locally or remote)
- Gmail account with app password
- npm or yarn

## Installation

### 1. Clone and Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
# Database - Update with your PostgreSQL credentials
DATABASE_URL="postgresql://user:password@localhost:5432/auth_db"

# JWT Secret - Change to a strong random string
JWT_SECRET="your-super-secret-jwt-key-that-should-be-very-long-and-random"

# Gmail Configuration
GMAIL_USER="your-email@gmail.com"
GMAIL_PASSWORD="your-app-password"

# App URL
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 3. Setup Gmail App Password

1. Enable 2-Factor Authentication on your Google Account
2. Go to https://myaccount.google.com/apppasswords
3. Select "Mail" and "Windows Computer" (or your device)
4. Generate app password
5. Copy the password and paste it in `.env.local` as `GMAIL_PASSWORD`

### 4. Create PostgreSQL Database

```bash
# Using psql
psql -U postgres
CREATE DATABASE auth_db;
```

### 5. Setup Prisma

```bash
# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate
```

When prompted, give the migration a name (e.g., "init")

### 6. Start the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Project Structure

```
project/
├── app/
│   ├── api/
│   │   └── auth/
│   │       ├── signup/
│   │       ├── login/
│   │       ├── verify-otp/
│   │       ├── forgot-password/
│   │       ├── reset-password/
│   │       ├── resend-otp/
│   │       └── logout/
│   ├── dashboard/
│   │   ├── user/
│   │   ├── police/
│   │   └── admin/
│   ├── (pages)
│   │   ├── login/
│   │   ├── signup/
│   │   ├── verify-otp/
│   │   ├── forgot-password/
│   │   └── reset-password/
│   ├── layout.tsx
│   ├── globals.css
│   └── page.tsx
├── lib/
│   ├── jwt.ts          (JWT generation & verification)
│   ├── otp.ts          (OTP generation & expiry)
│   ├── email.ts        (Email sending with Nodemailer)
│   ├── password.ts     (Password hashing & comparison)
│   ├── prisma.ts       (Prisma client)
│   └── middleware.ts   (Auth & role middleware)
├── prisma/
│   └── schema.prisma   (Database schema)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── postcss.config.js
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Create new user account |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/verify-otp` | Verify email with OTP |
| POST | `/api/auth/forgot-password` | Request password reset |
| POST | `/api/auth/reset-password` | Reset password with OTP |
| POST | `/api/auth/resend-otp` | Resend OTP |
| POST | `/api/auth/logout` | Logout user |

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page |
| Login | `/login` | User login |
| Signup | `/signup` | User registration |
| Verify OTP | `/verify-otp` | Email verification |
| Forgot Password | `/forgot-password` | Password reset request |
| Reset Password | `/reset-password` | Password reset confirmation |
| User Dashboard | `/dashboard/user` | User dashboard |
| Police Dashboard | `/dashboard/police` | Police dashboard (placeholder) |
| Admin Dashboard | `/dashboard/admin` | Admin dashboard (placeholder) |

## Authentication Flow

### Signup Flow
1. User fills signup form
2. User account created (inactive)
3. OTP generated and sent to email
4. User verifies email with OTP
5. Account activated, user redirected to login

### Login Flow
1. User enters credentials
2. Email verified check
3. Password validation
4. JWT token generated
5. Token stored in httpOnly cookie
6. User redirected to dashboard based on role

### Forgot Password Flow
1. User enters email
2. OTP generated and sent
3. User verifies OTP
4. User sets new password
5. Password updated, user redirected to login

## Security Features

🔒 **Password Hashing**: bcryptjs with 10-salt rounds  
🔒 **JWT Authentication**: 7-day expiration  
🔒 **HttpOnly Cookies**: Prevents XSS attacks  
🔒 **Email Verification**: Required before login  
🔒 **OTP Single-Use**: OTP marked as used after verification  
🔒 **OTP Expiry**: 10-minute expiration  

## Usage Examples

### Test Signup

```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Test Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

## Troubleshooting

### Email Not Sending
- Verify Gmail app password is correct
- Check Gmail account security settings
- Ensure 2FA is enabled on Google Account

### Database Connection Error
- Verify PostgreSQL is running
- Check DATABASE_URL in .env.local
- Ensure database exists

### Prisma Errors
```bash
# Regenerate Prisma Client
npm run prisma:generate

# Reset migrations (development only)
rm prisma/migrations -r
npm run prisma:migrate
```

## Future Enhancements

- [ ] Implement rate limiting
- [ ] Add email rate limiting
- [ ] Add social login (Google, GitHub)
- [ ] Implement 2FA with authenticator apps
- [ ] Add user profile management
- [ ] Police and Admin signup functionality
- [ ] Crime reporting system
- [ ] Police case management
- [ ] Admin dashboard features

## License

MIT License

## Support

For issues or questions, please create an issue in the repository.
