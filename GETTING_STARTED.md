# Getting Started with HostelEase 🚀

Welcome to HostelEase! This guide will help you get the application running in minutes.

## Prerequisites ✓

Make sure you have these installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **npm** (comes with Node.js)

## Quick Setup (5 minutes)

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 2: Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### Step 3: Start MongoDB
```bash
# Option 1: If MongoDB is installed as a service
sudo systemctl start mongod

# Option 2: Or start MongoDB directly
mongod
```

### Step 4: Start Backend Server
Open a new terminal:
```bash
cd backend
npm run dev
```
✅ Backend running at http://localhost:5000

### Step 5: Start Frontend Server
Open another terminal:
```bash
cd frontend
npm start
```
✅ Frontend running at http://localhost:3000

## First Time Access

1. **Open your browser**: http://localhost:3000
2. **Register as Admin**:
   - Click "Register"
   - Name: Admin User
   - Email: admin@hostelease.com
   - Password: admin123
   - Role: Admin
   - Phone: +1234567890
   - Click "Create Account"

3. **Add Some Rooms** (as Admin):
   - Go to "Rooms" in navbar
   - Click "+ Add Room"
   - Fill in room details
   - Save

4. **Register as Student** (in new incognito window):
   - Go to http://localhost:3000/register
   - Name: John Student
   - Email: student@hostelease.com
   - Password: student123
   - Role: Student
   - Student ID: STU001
   - Phone: +1234567891
   - Department: Computer Science
   - Year: 2

5. **Test the Application**:
   - As Student: Apply for a room
   - As Admin: Review and approve the application
   - As Student: Raise a complaint
   - As Admin: Resolve the complaint

## Project Structure Overview

```
hostelease/
├── backend/          # Express.js + MongoDB backend
│   ├── src/
│   │   ├── models/      # Database schemas
│   │   ├── routes/      # API endpoints
│   │   ├── controllers/ # Business logic
│   │   └── server.js    # Entry point
│   └── package.json
│
├── frontend/         # React + Tailwind frontend
│   ├── src/
│   │   ├── pages/       # Page components
│   │   ├── components/  # Reusable components
│   │   └── App.js       # Main app
│   └── package.json
│
└── README.md        # Full documentation
```

## Available Scripts

### Backend
```bash
npm start      # Start production server
npm run dev    # Start development server with nodemon
```

### Frontend
```bash
npm start      # Start development server
npm run build  # Build for production
npm test       # Run tests
```

## Key Features to Explore

### Admin Features
- 🏠 **Room Management**: Create, edit, delete rooms
- 📝 **Applications**: Review and approve/reject student applications
- 🔔 **Complaints**: Handle and resolve student complaints
- 📊 **Dashboard**: View statistics and quick actions

### Student Features
- 📝 **Apply**: Submit room application
- 👀 **Track**: View application status
- 🔔 **Complaints**: Raise and track issues
- 📊 **Dashboard**: View personal statistics

## Testing the APIs

### Using curl:
```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@hostelease.com","password":"admin123"}'

# Get rooms (replace TOKEN)
curl -X GET http://localhost:5000/api/rooms \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Using Postman:
1. Import base URL: `http://localhost:5000/api`
2. Test endpoints from API_REFERENCE.md

## Email Notifications (Optional)

To enable email notifications:

1. Edit `backend/.env`:
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
EMAIL_FROM=noreply@hostelease.com
```

2. For Gmail:
   - Enable 2-Factor Authentication
   - Generate App Password
   - Use App Password in EMAIL_PASSWORD

## Troubleshooting

### MongoDB Connection Error
```bash
# Check if MongoDB is running
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod
```

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Documentation

- 📖 **README.md**: Complete project documentation
- 🚀 **QUICK_START.md**: 5-minute setup guide  
- 📚 **API_REFERENCE.md**: All API endpoints
- 📋 **PROJECT_SUMMARY.md**: Project overview
- ✅ **PROJECT_CHECKLIST.md**: Feature checklist

## Support

Need help? Check:
1. Main README.md for detailed info
2. API_REFERENCE.md for API docs
3. Troubleshooting section above
4. Create an issue on GitHub

## Next Steps

1. ✅ Follow setup steps above
2. ✅ Create admin and student accounts
3. ✅ Add some rooms
4. ✅ Test application workflow
5. ✅ Explore all features
6. ✅ Read API documentation
7. ✅ Customize for your needs

---

**Enjoy using HostelEase!** 🎉

Built with ❤️ using the MERN Stack
