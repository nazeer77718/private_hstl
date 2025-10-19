import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';

// Auth pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

// Admin pages
import AdminRooms from './pages/admin/Rooms';
import AdminApplications from './pages/admin/Applications';
import AdminComplaints from './pages/admin/Complaints';

// Student pages
import StudentApply from './pages/student/Apply';
import StudentApplications from './pages/student/Applications';
import StudentComplaints from './pages/student/Complaints';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Navigate to="/dashboard" />} />

            {/* Protected routes */}
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />

            {/* Admin routes */}
            <Route
              path="/admin/rooms"
              element={
                <PrivateRoute adminOnly={true}>
                  <AdminRooms />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/applications"
              element={
                <PrivateRoute adminOnly={true}>
                  <AdminApplications />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/complaints"
              element={
                <PrivateRoute adminOnly={true}>
                  <AdminComplaints />
                </PrivateRoute>
              }
            />

            {/* Student routes */}
            <Route
              path="/student/apply"
              element={
                <PrivateRoute>
                  <StudentApply />
                </PrivateRoute>
              }
            />
            <Route
              path="/student/applications"
              element={
                <PrivateRoute>
                  <StudentApplications />
                </PrivateRoute>
              }
            />
            <Route
              path="/student/complaints"
              element={
                <PrivateRoute>
                  <StudentComplaints />
                </PrivateRoute>
              }
            />

            {/* 404 */}
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </Routes>
          
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
