# 🚀 Local Deployment Guide

Follow these steps to deploy and run the authentication system on your localhost.

## Prerequisites

- **Node.js** (v18+): Download from https://nodejs.org/
- **PostgreSQL**: Download from https://www.postgresql.org/download/
- **Git** (optional): https://git-scm.com/

## Step 1: Install PostgreSQL

### Windows
1. Download PostgreSQL installer from https://www.postgresql.org/download/windows/
2. Run the installer
3. Set the password for `postgres` user (remember this!)
4. Keep all default settings
5. Finish the installation

### Verify PostgreSQL is Running
```bash
# Open command prompt and test
psql --version
```

---

## Step 2: Create Database

### Option A: Using PostgreSQL GUI (pgAdmin)
1. Open pgAdmin (installed with PostgreSQL)
2. Connect to the local server
3. Right-click "Databases" → Create → Database
4. Name it `auth_db`
5. Click Save

### Option B: Using Command Line
```bash
# Open command prompt and login to PostgreSQL
psql -U postgres

# Enter password when prompted

# Inside psql, run:
CREATE DATABASE auth_db;

# Exit with:
\q
```

---

## Step 3: Configure Environment Variables

1. Open `.env.local` in the project root folder
2. Update the DATABASE_URL with your PostgreSQL credentials:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/auth_db"
```

Example (if your PostgreSQL password is `admin123`):
```env
DATABASE_URL="postgresql://postgres:admin123@localhost:5432/auth_db"
```

---

## Step 4: Setup Gmail for Email Verification

### Get Gmail App Password
1. Go to https://myaccount.google.com
2. Click "Security" in the left sidebar
3. Enable **2-Step Verification** (if not already enabled)
4. Go back to Security
5. Look for "App passwords"
6. Select "Mail" and "Windows Computer"
7. Click "Generate"
8. Copy the 16-character password

### Update .env.local
```env
GMAIL_USER="your-email@gmail.com"
GMAIL_PASSWORD="your-16-char-app-password"
```

---

## Step 5: Setup Prisma Database

Open command prompt in the project folder:

```bash
# Navigate to project
cd c:\Users\mr\OneDrive\Desktop\engineering\4thsem\project

# Generate Prisma Client
npx prisma generate

# Create database tables
npx prisma migrate dev --name init

# (Press Enter when prompted for migration name)
```

---

## Step 6: Start Development Server

```bash
# In the project directory, run:
npm run dev
```

You should see:
```
▲ Next.js 14.0.0
- Local:        http://localhost:3000
```

---

## Step 7: Access the Application

Open your browser and go to: **http://localhost:3000**

---

## 🧪 Testing the Application

### 1. Test Signup
1. Click "Sign Up"
2. Fill in:
   - Full Name: `John Doe`
   - Email: `your-email@gmail.com` (use your actual email)
   - Password: `Test123!`
   - Confirm: `Test123!`
3. Click "Create Account"
4. Check your email for the 6-digit OTP
5. Enter OTP and click "Verify"

### 2. Test Login
1. Click "Login"
2. Enter email and password
3. You'll be redirected to your dashboard

### 3. Test Forgot Password
1. Click "Forgot Password"
2. Enter your email
3. Check email for OTP
4. Enter OTP and new password
5. Login with new password

---

## 📊 View Database

To view and manage your database data:

```bash
# Open Prisma Studio
npx prisma studio
```

This opens a visual interface at `http://localhost:5555`

---

## ⚙️ Database Utilities

### Reset Database (Delete all data)
```bash
npx prisma migrate reset
```

### View Migration History
```bash
npx prisma migrate status
```

### Generate/Regenerate Prisma Client
```bash
npx prisma generate
```

---

## 🛠️ Useful Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npx prisma studio` | Open database GUI |
| `npx prisma generate` | Regenerate Prisma Client |
| `npx prisma migrate dev --name <name>` | Create new migration |

---

## ❌ Troubleshooting

### "Database connection failed"
- ✅ Verify PostgreSQL is running: `psql --version`
- ✅ Check DATABASE_URL in `.env.local`
- ✅ Make sure `auth_db` database exists

### "Email not sending"
- ✅ Verify Gmail credentials in `.env.local`
- ✅ Check if 2FA is enabled on Google Account
- ✅ Use correct app password (16 characters, not your Gmail password)

### "npm install failed"
- ✅ Delete `node_modules` folder and `package-lock.json`
- ✅ Run `npm install` again
- ✅ Update Node.js to latest version

### "Port 3000 already in use"
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F
```

---

## 🔒 Security Notes

- Change `JWT_SECRET` to a random string for production
- Never commit `.env.local` to version control
- Always use `NEXT_PUBLIC_` prefix only for public variables
- Update email credentials from Gmail app passwords, not your main password

---

## 📱 API Testing

Test the API with curl or Postman:

### Signup
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "fullName":"John Doe",
    "email":"john@example.com",
    "password":"password123",
    "confirmPassword":"password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email":"john@example.com",
    "password":"password123"
  }'
```

---

## ✅ Deployment Checklist

- [ ] PostgreSQL installed and running
- [ ] Database `auth_db` created
- [ ] `.env.local` configured with correct credentials
- [ ] Gmail app password setup
- [ ] Prisma migrations completed
- [ ] Development server running at localhost:3000
- [ ] Signup/Login/OTP verification tested
- [ ] Password reset tested

---

## 📞 Need Help?

1. Check `.env.local` file configuration
2. Verify PostgreSQL is running
3. Check browser console for errors (F12)
4. Look at terminal output for API errors
5. Review README.md for additional info

---

**Happy developing! 🎉**
