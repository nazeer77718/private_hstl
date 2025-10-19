import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-primary-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to={isAuthenticated ? '/dashboard' : '/'} className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="text-primary-600 font-bold text-xl">H</span>
            </div>
            <span className="text-xl font-bold">HostelEase</span>
          </Link>

          {isAuthenticated ? (
            <div className="flex items-center space-x-6">
              <Link to="/dashboard" className="hover:text-primary-200 transition">
                Dashboard
              </Link>
              
              {isAdmin ? (
                <>
                  <Link to="/admin/rooms" className="hover:text-primary-200 transition">
                    Rooms
                  </Link>
                  <Link to="/admin/applications" className="hover:text-primary-200 transition">
                    Applications
                  </Link>
                  <Link to="/admin/complaints" className="hover:text-primary-200 transition">
                    Complaints
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/student/apply" className="hover:text-primary-200 transition">
                    Apply
                  </Link>
                  <Link to="/student/applications" className="hover:text-primary-200 transition">
                    My Applications
                  </Link>
                  <Link to="/student/complaints" className="hover:text-primary-200 transition">
                    Complaints
                  </Link>
                </>
              )}

              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-primary-400 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold">{user?.name?.charAt(0)}</span>
                  </div>
                  <span className="text-sm">{user?.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-primary-700 hover:bg-primary-800 px-4 py-2 rounded-lg transition"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <Link
                to="/login"
                className="hover:text-primary-200 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-white text-primary-600 px-4 py-2 rounded-lg hover:bg-primary-50 transition font-semibold"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
