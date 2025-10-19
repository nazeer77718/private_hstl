import React, { useEffect, useState } from 'react';
import { complaintAPI } from '../../services/api';
import { toast } from 'react-toastify';
import LoadingSpinner from '../../components/LoadingSpinner';

const Complaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [resolution, setResolution] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetchComplaints();
  }, [filter]);

  const fetchComplaints = async () => {
    try {
      const params = filter !== 'all' ? { status: filter } : {};
      const { data } = await complaintAPI.getAll(params);
      setComplaints(data.data);
    } catch (error) {
      toast.error('Failed to fetch complaints');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!status) {
      toast.error('Please select a status');
      return;
    }

    if ((status === 'resolved' || status === 'closed') && !resolution) {
      toast.error('Please provide a resolution');
      return;
    }

    try {
      await complaintAPI.update(selectedComplaint._id, { status, resolution });
      toast.success('Complaint updated successfully');
      setShowModal(false);
      setSelectedComplaint(null);
      setResolution('');
      setStatus('');
      fetchComplaints();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update complaint');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'bg-yellow-100 text-yellow-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'urgent': return 'bg-red-100 text-red-800';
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
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Complaints Management</h1>
          
          <div className="flex gap-2">
            {['all', 'open', 'in-progress', 'resolved', 'closed'].map((filterStatus) => (
              <button
                key={filterStatus}
                onClick={() => setFilter(filterStatus)}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  filter === filterStatus
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {filterStatus.charAt(0).toUpperCase() + filterStatus.slice(1).replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {complaints.map((complaint) => (
            <div key={complaint._id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <h3 className="text-xl font-bold text-gray-900">
                      {complaint.title}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(complaint.status)}`}>
                      {complaint.status}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getPriorityColor(complaint.priority)}`}>
                      {complaint.priority}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-gray-600 text-sm">Student</p>
                      <p className="font-semibold">{complaint.student?.name}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Student ID</p>
                      <p className="font-semibold">{complaint.student?.studentId}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Category</p>
                      <p className="font-semibold capitalize">{complaint.category}</p>
                    </div>
                    {complaint.room && (
                      <div>
                        <p className="text-gray-600 text-sm">Room</p>
                        <p className="font-semibold">Room {complaint.room.roomNumber}</p>
                      </div>
                    )}
                  </div>

                  <div className="mb-4">
                    <p className="text-gray-600 text-sm">Description</p>
                    <p className="text-gray-700">{complaint.description}</p>
                  </div>

                  {complaint.resolution && (
                    <div className="bg-green-50 p-3 rounded-lg mb-4">
                      <p className="text-green-800">
                        <span className="font-semibold">Resolution:</span> {complaint.resolution}
                      </p>
                      {complaint.resolvedAt && (
                        <p className="text-green-700 text-sm mt-1">
                          Resolved on: {new Date(complaint.resolvedAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  )}

                  <p className="text-gray-500 text-sm">
                    Submitted on: {new Date(complaint.createdAt).toLocaleDateString()}
                  </p>
                </div>

                {complaint.status !== 'closed' && (
                  <button
                    onClick={() => {
                      setSelectedComplaint(complaint);
                      setStatus(complaint.status);
                      setResolution(complaint.resolution || '');
                      setShowModal(true);
                    }}
                    className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg font-semibold transition ml-4"
                  >
                    Update
                  </button>
                )}
              </div>
            </div>
          ))}

          {complaints.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No complaints found</p>
            </div>
          )}
        </div>

        {/* Modal */}
        {showModal && selectedComplaint && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-8 max-w-md w-full">
              <h2 className="text-2xl font-bold mb-6">
                Update Complaint
              </h2>

              <div className="mb-6">
                <p className="text-gray-700 mb-2">
                  <span className="font-semibold">Title:</span> {selectedComplaint.title}
                </p>
                <p className="text-gray-700 mb-2">
                  <span className="font-semibold">Student:</span> {selectedComplaint.student?.name}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="open">Open</option>
                    <option value="in-progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Resolution {(status === 'resolved' || status === 'closed') && <span className="text-red-500">*</span>}
                  </label>
                  <textarea
                    value={resolution}
                    onChange={(e) => setResolution(e.target.value)}
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Describe the resolution..."
                  />
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <button
                  onClick={handleUpdate}
                  className="flex-1 bg-primary-600 hover:bg-primary-700 text-white py-2 rounded-lg font-semibold transition"
                >
                  Update
                </button>
                <button
                  onClick={() => {
                    setShowModal(false);
                    setSelectedComplaint(null);
                    setResolution('');
                    setStatus('');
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

export default Complaints;
