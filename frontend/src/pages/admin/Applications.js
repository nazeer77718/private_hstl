import React, { useEffect, useState } from 'react';
import { applicationAPI, roomAPI } from '../../services/api';
import { toast } from 'react-toastify';
import LoadingSpinner from '../../components/LoadingSpinner';

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedApp, setSelectedApp] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');

  useEffect(() => {
    fetchData();
  }, [filter]);

  const fetchData = async () => {
    try {
      const params = filter !== 'all' ? { status: filter } : {};
      const [appsRes, roomsRes] = await Promise.all([
        applicationAPI.getAll(params),
        roomAPI.getAll({ available: true })
      ]);
      
      setApplications(appsRes.data.data);
      setRooms(roomsRes.data.data);
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async () => {
    if (!selectedRoom) {
      toast.error('Please select a room');
      return;
    }

    try {
      await applicationAPI.approve(selectedApp._id, selectedRoom);
      toast.success('Application approved successfully');
      setShowModal(false);
      setSelectedApp(null);
      setSelectedRoom('');
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to approve application');
    }
  };

  const handleReject = async () => {
    if (!rejectionReason) {
      toast.error('Please provide a rejection reason');
      return;
    }

    try {
      await applicationAPI.reject(selectedApp._id, rejectionReason);
      toast.success('Application rejected');
      setShowModal(false);
      setSelectedApp(null);
      setRejectionReason('');
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to reject application');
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
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Applications Management</h1>
          
          <div className="flex gap-2">
            {['all', 'pending', 'approved', 'rejected'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  filter === status
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {applications.map((app) => (
            <div key={app._id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <h3 className="text-xl font-bold text-gray-900">
                      {app.student?.name}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(app.status)}`}>
                      {app.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-gray-600 text-sm">Student ID</p>
                      <p className="font-semibold">{app.student?.studentId}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Email</p>
                      <p className="font-semibold">{app.student?.email}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Phone</p>
                      <p className="font-semibold">{app.student?.phone}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Department</p>
                      <p className="font-semibold">{app.student?.department}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-gray-600 text-sm">Room Preference</p>
                      <p className="font-semibold capitalize">{app.roomPreference}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Duration</p>
                      <p className="font-semibold">{app.duration}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-gray-600 text-sm">Reason</p>
                    <p className="text-gray-700">{app.reason}</p>
                  </div>

                  {app.status === 'approved' && app.allocatedRoom && (
                    <div className="bg-green-50 p-3 rounded-lg">
                      <p className="text-green-800 font-semibold">
                        Allocated Room: {app.allocatedRoom.roomNumber} (Floor {app.allocatedRoom.floor})
                      </p>
                    </div>
                  )}

                  {app.status === 'rejected' && app.rejectionReason && (
                    <div className="bg-red-50 p-3 rounded-lg">
                      <p className="text-red-800">
                        <span className="font-semibold">Reason:</span> {app.rejectionReason}
                      </p>
                    </div>
                  )}

                  <p className="text-gray-500 text-sm mt-4">
                    Applied on: {new Date(app.applicationDate).toLocaleDateString()}
                  </p>
                </div>

                {app.status === 'pending' && (
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => {
                        setSelectedApp(app);
                        setShowModal(true);
                      }}
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => {
                        setSelectedApp(app);
                        setShowModal(true);
                      }}
                      className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {applications.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No applications found</p>
            </div>
          )}
        </div>

        {/* Modal */}
        {showModal && selectedApp && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-8 max-w-md w-full">
              <h2 className="text-2xl font-bold mb-6">
                Review Application
              </h2>

              <div className="mb-6">
                <p className="text-gray-700 mb-2">
                  <span className="font-semibold">Student:</span> {selectedApp.student?.name}
                </p>
                <p className="text-gray-700 mb-2">
                  <span className="font-semibold">Preference:</span> {selectedApp.roomPreference}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Room to Allocate
                  </label>
                  <select
                    value={selectedRoom}
                    onChange={(e) => setSelectedRoom(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">-- Select Room --</option>
                    {rooms
                      .filter(r => r.type === selectedApp.roomPreference && r.available)
                      .map(room => (
                        <option key={room._id} value={room._id}>
                          Room {room.roomNumber} - Floor {room.floor} ({room.occupied}/{room.capacity} occupied)
                        </option>
                      ))
                    }
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Or Provide Rejection Reason
                  </label>
                  <textarea
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter reason for rejection..."
                  />
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <button
                  onClick={handleApprove}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold transition"
                  disabled={!selectedRoom}
                >
                  Approve
                </button>
                <button
                  onClick={handleReject}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-semibold transition"
                  disabled={!rejectionReason}
                >
                  Reject
                </button>
                <button
                  onClick={() => {
                    setShowModal(false);
                    setSelectedApp(null);
                    setSelectedRoom('');
                    setRejectionReason('');
                  }}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-2 rounded-lg font-semibold transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Applications;
