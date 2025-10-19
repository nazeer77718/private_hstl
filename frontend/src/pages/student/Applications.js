import React, { useEffect, useState } from 'react';
import { applicationAPI } from '../../services/api';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../../components/LoadingSpinner';

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const { data } = await applicationAPI.getAll();
      setApplications(data.data);
    } catch (error) {
      toast.error('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      try {
        await applicationAPI.delete(id);
        toast.success('Application deleted successfully');
        fetchApplications();
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to delete application');
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'approved': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return '⏳';
      case 'approved': return '✅';
      case 'rejected': return '❌';
      default: return '📝';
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
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Applications</h1>
          <Link
            to="/student/apply"
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            + New Application
          </Link>
        </div>

        {applications.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <span className="text-6xl mb-4 block">📝</span>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No Applications Yet</h2>
            <p className="text-gray-600 mb-6">You haven't submitted any hostel applications</p>
            <Link
              to="/student/apply"
              className="inline-block bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              Apply Now
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((app) => (
              <div key={app._id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-3xl">{getStatusIcon(app.status)}</span>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">
                          Room Application
                        </h3>
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mt-1 ${getStatusColor(app.status)}`}>
                          {app.status.toUpperCase()}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <p className="text-gray-600 text-sm">Room Preference</p>
                        <p className="font-semibold capitalize">{app.roomPreference}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm">Duration</p>
                        <p className="font-semibold">{app.duration}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm">Applied On</p>
                        <p className="font-semibold">{new Date(app.applicationDate).toLocaleDateString()}</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-gray-600 text-sm">Reason</p>
                      <p className="text-gray-700">{app.reason}</p>
                    </div>

                    {app.status === 'approved' && app.allocatedRoom && (
                      <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                        <h4 className="font-semibold text-green-900 mb-2">🎉 Congratulations!</h4>
                        <p className="text-green-800">
                          You have been allocated <strong>Room {app.allocatedRoom.roomNumber}</strong> on Floor {app.allocatedRoom.floor}.
                        </p>
                        <p className="text-green-700 text-sm mt-1">
                          Please visit the hostel office for further formalities.
                        </p>
                      </div>
                    )}

                    {app.status === 'rejected' && app.rejectionReason && (
                      <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                        <h4 className="font-semibold text-red-900 mb-2">Application Rejected</h4>
                        <p className="text-red-800">
                          <strong>Reason:</strong> {app.rejectionReason}
                        </p>
                        <p className="text-red-700 text-sm mt-1">
                          You can submit a new application if needed.
                        </p>
                      </div>
                    )}

                    {app.status === 'pending' && (
                      <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                        <p className="text-yellow-800">
                          ⏳ Your application is under review. You will be notified once a decision is made.
                        </p>
                      </div>
                    )}
                  </div>

                  {app.status === 'pending' && (
                    <button
                      onClick={() => handleDelete(app._id)}
                      className="ml-4 bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-lg font-semibold transition"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Applications;
