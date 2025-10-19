# Quick Start Guide - HostelEase

Get up and running with HostelEase in 5 minutes!

## Prerequisites Check

```bash
# Check Node.js version (should be v14+)
node --version

# Check npm version
npm --version

# Check if MongoDB is installed
mongod --version
```

## Setup Steps

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 3. Start MongoDB

```bash
# Start MongoDB service
sudo systemctl start mongod

# Or run MongoDB directly
mongod
```

### 4. Configure Environment

The `.env` file is already configured with default values. If you want email notifications:

```bash
cd backend
nano .env
```

Uncomment and configure email settings.

### 5. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
✅ Backend running at `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```
✅ Frontend running at `http://localhost:3000`

## First Time Setup

### Create Admin Account
1. Open browser: `http://localhost:3000/register`
2. Fill in details:
   - Name: Admin User
   - Email: admin@hostelease.com
   - Password: admin123
   - Role: **Admin**
   - Phone: +1234567890
3. Click "Create Account"

### Create Student Account
1. Go to: `http://localhost:3000/register`
2. Fill in details:
   - Name: John Doe
   - Email: student@hostelease.com
   - Password: student123
   - Role: **Student**
   - Student ID: STU001
   - Phone: +1234567891
   - Department: Computer Science
   - Year: 2
3. Click "Create Account"

## Test the System

### As Admin:
1. Login with admin credentials
2. Go to "Rooms" → Add a room
   - Room Number: 101
   - Floor: 1
   - Type: Double
   - Capacity: 2
   - Rent: 500
3. Check "Applications" for student requests
4. Approve applications by assigning rooms

### As Student:
1. Login with student credentials
2. Go to "Apply" → Submit application
3. Check "My Applications" for status
4. Go to "Complaints" → Raise a complaint

## API Testing with curl

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@hostelease.com","password":"admin123"}'
```

### Get Rooms (replace TOKEN)
```bash
curl -X GET http://localhost:5000/api/rooms \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Common Issues

### Port already in use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### MongoDB not running
```bash
sudo systemctl status mongod
sudo systemctl start mongod
```

### Cannot find module
```bash
# In backend or frontend directory
rm -rf node_modules package-lock.json
npm install
```

## Default Credentials

After running the quick setup above:

**Admin:**
- Email: admin@hostelease.com
- Password: admin123

**Student:**
- Email: student@hostelease.com
- Password: student123

## Next Steps

1. ✅ Explore the admin dashboard
2. ✅ Create multiple rooms
3. ✅ Test the application workflow
4. ✅ Try the complaint system
5. ✅ Configure email notifications (optional)

## Need Help?

- Check the main [README.md](README.md) for detailed documentation
- API Documentation section in README
- Troubleshooting section for common errors

---

**Happy coding! 🚀**
