# HostelEase - Hostel Management System

A comprehensive full-stack hostel management system built with the MERN stack (MongoDB, Express.js, React, Node.js). HostelEase streamlines hostel operations with separate dashboards for administrators and students, featuring room management, application processing, complaint handling, and email notifications.

![MERN Stack](https://img.shields.io/badge/MERN-Stack-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248)
![Express.js](https://img.shields.io/badge/Express.js-Backend-000000)
![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Styling-38B2AC)

## 🌟 Features

### Admin Features
- **Room Management**: Create, update, and delete hostel rooms with details like capacity, type, amenities, and rent
- **Application Review**: Review student applications, approve with room allocation, or reject with reasons
- **Complaint Resolution**: View and resolve student complaints with status tracking
- **Dashboard**: Overview of all rooms, applications, and complaints with statistics

### Student Features
- **Room Application**: Apply for hostel accommodation with room preferences and duration
- **Application Tracking**: View application status (pending, approved, rejected) in real-time
- **Complaint System**: Raise complaints with categories (maintenance, cleanliness, security, etc.)
- **Status Updates**: Receive notifications when applications are processed or complaints resolved

### Technical Features
- **JWT Authentication**: Secure token-based authentication system
- **Role-Based Access Control**: Separate admin and student roles with appropriate permissions
- **RESTful APIs**: Clean and well-structured API endpoints
- **Input Validation**: Comprehensive validation using express-validator
- **Email Notifications**: Optional email alerts for room allocation and complaint resolution
- **Responsive Design**: Modern UI with Tailwind CSS that works on all devices
- **Real-time Updates**: Dynamic data fetching and state management

## 🏗️ Project Structure

```
hostelease/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js           # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── authController.js     # Authentication logic
│   │   │   ├── roomController.js     # Room management
│   │   │   ├── applicationController.js
│   │   │   └── complaintController.js
│   │   ├── middleware/
│   │   │   └── auth.js               # JWT authentication middleware
│   │   ├── models/
│   │   │   ├── User.js               # User schema
│   │   │   ├── Room.js               # Room schema
│   │   │   ├── Application.js        # Application schema
│   │   │   └── Complaint.js          # Complaint schema
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── roomRoutes.js
│   │   │   ├── applicationRoutes.js
│   │   │   └── complaintRoutes.js
│   │   ├── utils/
│   │   │   ├── emailService.js       # Email notifications
│   │   │   └── generateToken.js      # JWT token generation
│   │   └── server.js                 # Express server setup
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── public/
    │   ├── index.html
    │   └── manifest.json
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js             # Navigation bar
    │   │   ├── PrivateRoute.js       # Protected route wrapper
    │   │   └── LoadingSpinner.js     # Loading component
    │   ├── context/
    │   │   └── AuthContext.js        # Authentication context
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Dashboard.js
    │   │   ├── admin/
    │   │   │   ├── Rooms.js
    │   │   │   ├── Applications.js
    │   │   │   └── Complaints.js
    │   │   └── student/
    │   │       ├── Apply.js
    │   │       ├── Applications.js
    │   │       └── Complaints.js
    │   ├── services/
    │   │   └── api.js                # API service layer
    │   ├── utils/
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── tailwind.config.js
    ├── postcss.config.js
    └── package.json
```

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher)
- **MongoDB** (v4.4 or higher)
- **npm** or **yarn**

### Installation

#### 1. Clone the repository
```bash
git clone <repository-url>
cd hostelease
```

#### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env file with your configurations
nano .env
```

**Configure your `.env` file:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hostelease
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d

# Email Configuration (Optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
EMAIL_FROM=noreply@hostelease.com
```

**Note**: For Gmail, you need to use an [App Password](https://support.google.com/accounts/answer/185833?hl=en) instead of your regular password.

#### 3. Frontend Setup

```bash
# Navigate to frontend directory (from root)
cd frontend

# Install dependencies
npm install
```

#### 4. Start MongoDB

```bash
# Make sure MongoDB is running
mongod

# Or if using MongoDB as a service
sudo systemctl start mongod
```

#### 5. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```
Frontend will run on `http://localhost:3000`

## 📱 Usage

### Creating Admin Account
1. Navigate to `http://localhost:3000/register`
2. Fill in the registration form
3. Select **"Admin"** as the role
4. Submit the form

### Creating Student Account
1. Navigate to `http://localhost:3000/register`
2. Fill in the registration form
3. Select **"Student"** as the role
4. Fill in additional student information (Student ID, Department, Year)
5. Submit the form

### Admin Workflow
1. **Login** as admin
2. **Add Rooms**: Navigate to "Rooms" and create hostel rooms
3. **Review Applications**: Check "Applications" to approve/reject student requests
4. **Handle Complaints**: Resolve student complaints in "Complaints" section

### Student Workflow
1. **Login** as student
2. **Apply for Room**: Go to "Apply" and submit an application
3. **Track Status**: View application status in "My Applications"
4. **Raise Complaints**: Submit issues in "Complaints" section

## 🔌 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student",
  "studentId": "STU12345",
  "phone": "+1234567890",
  "department": "Computer Science",
  "year": 2
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

### Room Endpoints

#### Get All Rooms
```http
GET /api/rooms
Authorization: Bearer <token>
```

#### Create Room (Admin Only)
```http
POST /api/rooms
Authorization: Bearer <token>
Content-Type: application/json

{
  "roomNumber": "101",
  "floor": 1,
  "type": "double",
  "capacity": 2,
  "rent": 500,
  "gender": "any",
  "amenities": ["WiFi", "AC", "Study Table"],
  "status": "available"
}
```

### Application Endpoints

#### Get All Applications
```http
GET /api/applications
Authorization: Bearer <token>
```

#### Create Application (Student Only)
```http
POST /api/applications
Authorization: Bearer <token>
Content-Type: application/json

{
  "roomPreference": "double",
  "duration": "2-semester",
  "reason": "Need accommodation for academic year"
}
```

#### Approve Application (Admin Only)
```http
PUT /api/applications/:id/approve
Authorization: Bearer <token>
Content-Type: application/json

{
  "roomId": "room_id_here"
}
```

### Complaint Endpoints

#### Get All Complaints
```http
GET /api/complaints
Authorization: Bearer <token>
```

#### Create Complaint (Student Only)
```http
POST /api/complaints
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "AC not working",
  "description": "The AC in my room has stopped working",
  "category": "maintenance",
  "priority": "high"
}
```

#### Update Complaint (Admin Only)
```http
PUT /api/complaints/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "resolved",
  "resolution": "AC has been repaired"
}
```

## 🎨 Tech Stack

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT**: JSON Web Tokens for authentication
- **bcryptjs**: Password hashing
- **express-validator**: Input validation
- **nodemailer**: Email notifications
- **dotenv**: Environment variable management
- **cors**: Cross-origin resource sharing

### Frontend
- **React**: UI library
- **React Router**: Client-side routing
- **Axios**: HTTP client
- **Tailwind CSS**: Utility-first CSS framework
- **React Toastify**: Toast notifications
- **Context API**: State management

## 🔒 Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Authentication**: Secure token-based auth
- **Protected Routes**: Role-based access control
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Configured CORS policies
- **Environment Variables**: Sensitive data protection

## 📧 Email Notifications

The system sends automated emails for:
1. **Room Allocation**: When an application is approved
2. **Complaint Resolution**: When a complaint is resolved

To enable email notifications:
1. Configure email settings in `.env`
2. For Gmail, enable 2FA and create an App Password
3. Use the App Password in `EMAIL_PASSWORD` field

## 🎯 Future Enhancements

- [ ] Payment integration for room rent
- [ ] File upload for application documents
- [ ] Room booking system with date ranges
- [ ] Maintenance request tracking
- [ ] Student feedback and ratings
- [ ] Analytics dashboard for admins
- [ ] Mobile application
- [ ] Real-time chat support
- [ ] Visitor management system
- [ ] Automated room assignment

## 🐛 Troubleshooting

### MongoDB Connection Issues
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

### Node Modules Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For support, email support@hostelease.com or create an issue in the repository.

## 🙏 Acknowledgments

- MongoDB for the excellent database
- React team for the amazing frontend library
- Tailwind CSS for the beautiful styling framework
- All contributors who help improve this project

---

**Built with ❤️ using the MERN Stack**
