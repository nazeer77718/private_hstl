import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { roomAPI, applicationAPI, complaintAPI } from '../services/api';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';

const Dashboard = () => {
  const { user, isAdmin } = useAuth();
  const [stats, setStats] = useState({
    rooms: 0,
    applications: 0,
    complaints: 0,
    pendingApplications: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, [isAdmin]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      if (isAdmin) {
        const [roomsRes, appsRes, complaintsRes] = await Promise.all([
          roomAPI.getAll(),
          applicationAPI.getAll(),
          complaintAPI.getAll()
        ]);

        setStats({
          rooms: roomsRes.data.count,
          applications: appsRes.data.count,
          complaints: complaintsRes.data.count,
          pendingApplications: appsRes.data.data.filter(app => app.status === 'pending').length
        });
      } else {
        const [appsRes, complaintsRes] = await Promise.all([
          applicationAPI.getAll(),
          complaintAPI.getAll()
        ]);

        setStats({
          applications: appsRes.data.count,
          complaints: complaintsRes.data.count,
          pendingApplications: appsRes.data.data.filter(app => app.status === 'pending').length,
          approvedApplications: appsRes.data.data.filter(app => app.status === 'approved').length
        });
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}! 👋
          </h1>
          <p className="mt-2 text-gray-600">
            {isAdmin ? 'Admin Dashboard' : 'Student Dashboard'}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {isAdmin ? (
            <>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Rooms</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stats.rooms}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">🏠</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Applications</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stats.applications}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">📝</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Pending</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stats.pendingApplications}</p>
                  </div>
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">⏳</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Complaints</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stats.complaints}</p>
                  </div>
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">🔔</span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">My Applications</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stats.applications}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">📝</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Pending</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stats.pendingApplications}</p>
                  </div>
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">⏳</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Approved</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stats.approvedApplications}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">✅</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">My Complaints</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stats.complaints}</p>
                  </div>
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">🔔</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {isAdmin ? (
              <>
                <Link
                  to="/admin/rooms"
                  className="bg-primary-50 hover:bg-primary-100 p-4 rounded-lg transition text-center"
                >
                  <span className="text-2xl block mb-2">🏠</span>
                  <p className="font-semibold text-primary-700">Manage Rooms</p>
                </Link>
                <Link
                  to="/admin/applications"
                  className="bg-green-50 hover:bg-green-100 p-4 rounded-lg transition text-center"
                >
                  <span className="text-2xl block mb-2">📝</span>
                  <p className="font-semibold text-green-700">Review Applications</p>
                </Link>
                <Link
                  to="/admin/complaints"
                  className="bg-red-50 hover:bg-red-100 p-4 rounded-lg transition text-center"
                >
                  <span className="text-2xl block mb-2">🔔</span>
                  <p className="font-semibold text-red-700">Handle Complaints</p>
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/student/apply"
                  className="bg-primary-50 hover:bg-primary-100 p-4 rounded-lg transition text-center"
                >
                  <span className="text-2xl block mb-2">📝</span>
                  <p className="font-semibold text-primary-700">Apply for Room</p>
                </Link>
                <Link
                  to="/student/applications"
                  className="bg-green-50 hover:bg-green-100 p-4 rounded-lg transition text-center"
                >
                  <span className="text-2xl block mb-2">📋</span>
                  <p className="font-semibold text-green-700">View Applications</p>
                </Link>
                <Link
                  to="/student/complaints"
                  className="bg-red-50 hover:bg-red-100 p-4 rounded-lg transition text-center"
                >
                  <span className="text-2xl block mb-2">🔔</span>
                  <p className="font-semibold text-red-700">Raise Complaint</p>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
