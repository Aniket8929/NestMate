import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const OwnerDashboard = () => {
  const { user } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyRooms = async () => {
      try {
        const res = await api.get('/api/rooms/owner/my-rooms');
        setRooms(res.data.data);
      } catch (error) {
        toast.error('Failed to load rooms');
      } finally {
        setLoading(false);
      }
    };
    fetchMyRooms();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this room?')) return;
    try {
      await api.delete(`/api/rooms/${id}`);
      setRooms(rooms.filter(r => r._id !== id));
      toast.success('Room deleted successfully');
    } catch (error) {
      toast.error('Failed to delete room');
    }
  };

  const handleToggleAvailability = async (id, currentStatus) => {
    try {
      const res = await api.put(`/api/rooms/${id}`, { isAvailable: !currentStatus });
      setRooms(rooms.map(r => r._id === id ? res.data.data : r));
      toast.success(res.data.data.isAvailable ? 'Room is now available' : 'Room is now unavailable');
    } catch (error) {
      toast.error('Failed to update room');
    }
  };

  const stats = {
    total: rooms.length,
    active: rooms.filter(r => r.isAvailable).length,
    reviews: rooms.reduce((acc, r) => acc + (r.reviewCount || 0), 0),
    avgRating: rooms.length > 0
      ? (rooms.reduce((acc, r) => acc + (r.rating || 0), 0) / rooms.filter(r => r.rating > 0).length || 0).toFixed(1)
      : '0.0'
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Owner Dashboard</h1>
          <Link
            to="/rooms/add"
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-red-600 transition"
          >
            + Add New Room
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Listings', value: stats.total, icon: '🏠' },
            { label: 'Active Listings', value: stats.active, icon: '✅' },
            { label: 'Total Reviews', value: stats.reviews, icon: '⭐' },
            { label: 'Avg Rating', value: stats.avgRating, icon: '★' },
          ].map((stat, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                </div>
                <span className="text-3xl">{stat.icon}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Rooms Table */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="font-semibold text-lg">Your Listings</h2>
          </div>

          {loading ? (
            <div className="p-6 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary mx-auto"></div>
            </div>
          ) : rooms.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Room</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rating</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {rooms.map((room) => (
                    <tr key={room._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <img
                            src={room.images?.[0] || 'https://via.placeholder.com/50'}
                            alt={room.title}
                            className="w-12 h-12 rounded object-cover"
                          />
                          <div>
                            <p className="font-medium text-gray-800 line-clamp-1">{room.title}</p>
                            <p className="text-sm text-gray-500">{room.location?.city}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">₹{room.price}/mo</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleToggleAvailability(room._id, room.isAvailable)}
                          className={`px-3 py-1 rounded-full text-sm ${
                            room.isAvailable ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {room.isAvailable ? 'Available' : 'Unavailable'}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-yellow-500">{'★'.repeat(Math.round(room.rating || 0))}</span>
                        <span className="text-gray-400 text-sm ml-1">({room.reviewCount || 0})</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          to={`/rooms/edit/${room._id}`}
                          className="text-primary hover:underline mr-4"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(room._id)}
                          className="text-red-500 hover:underline"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-12 text-center">
              <div className="text-6xl mb-4">🏠</div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">No rooms listed yet</h3>
              <p className="text-gray-500 mb-4">Start by adding your first room listing</p>
              <Link
                to="/rooms/add"
                className="inline-block bg-primary text-white px-6 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Add Your First Room
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;
