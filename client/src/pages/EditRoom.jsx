import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';

const EditRoom = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    roomType: 'Single',
    gender: 'Male',
    location: {
      address: '',
      city: '',
      pincode: '',
      nearCollege: '',
    },
    facilities: [],
    images: [],
    video: '',
    rules: {
      noSmoking: false,
      noGuests: false,
      noAlcohol: false,
      curfewTime: '',
    },
    isAvailable: true,
  });

  const allFacilities = ['WiFi', 'AC', 'Food', 'Laundry', 'Parking', 'CCTV', 'Gym', 'Power Backup', 'Study Room', 'TV'];

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const res = await api.get(`/api/rooms/${id}`);
        const room = res.data.data;
        setFormData({
          title: room.title || '',
          description: room.description || '',
          price: room.price || '',
          roomType: room.roomType || 'Single',
          gender: room.gender || 'Male',
          location: {
            address: room.location?.address || '',
            city: room.location?.city || '',
            pincode: room.location?.pincode || '',
            nearCollege: room.location?.nearCollege || '',
          },
          facilities: room.facilities || [],
          images: room.images || [],
          video: room.video || '',
          rules: {
            noSmoking: room.rules?.noSmoking || false,
            noGuests: room.rules?.noGuests || false,
            noAlcohol: room.rules?.noAlcohol || false,
            curfewTime: room.rules?.curfewTime || '',
          },
          isAvailable: room.isAvailable ?? true,
        });
      } catch (error) {
        toast.error('Failed to load room');
        navigate('/dashboard');
      } finally {
        setFetching(false);
      }
    };
    fetchRoom();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.startsWith('location.')) {
      const field = name.split('.')[1];
      setFormData({ ...formData, location: { ...formData.location, [field]: value } });
    } else if (name.startsWith('rules.')) {
      const field = name.split('.')[1];
      setFormData({ ...formData, rules: { ...formData.rules, [field]: checked } });
    } else {
      setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
    }
  };

  const handleFacilityToggle = (facility) => {
    const current = formData.facilities;
    const updated = current.includes(facility)
      ? current.filter(f => f !== facility)
      : [...current, facility];
    setFormData({ ...formData, facilities: updated });
  };

  const handleImageUpload = async (e) => {
    const files = e.target.files;
    if (files.length > 8) {
      toast.error('Maximum 8 images allowed');
      return;
    }

    const formDataImg = new FormData();
    for (let i = 0; i < files.length; i++) {
      formDataImg.append('images', files[i]);
    }

    try {
      setLoading(true);
      const res = await api.post('/api/upload/images', formDataImg, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setFormData({ ...formData, images: [...formData.images, ...res.data.data] });
      toast.success('Images uploaded successfully');
    } catch (error) {
      toast.error('Failed to upload images');
    } finally {
      setLoading(false);
    }
  };

  const removeImage = (index) => {
    const updated = formData.images.filter((_, i) => i !== index);
    setFormData({ ...formData, images: updated });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await api.put(`/api/rooms/${id}`, formData);
      toast.success('Room updated successfully');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update room');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Edit Room</h1>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between">
            {['Basic Info', 'Location & Facilities', 'Media & Rules'].map((label, idx) => (
              <div key={idx} className="flex-1 text-center">
                <div
                  className={`w-8 h-8 rounded-full mx-auto mb-2 flex items-center justify-center ${
                    step > idx + 1 ? 'bg-primary text-white' : step === idx + 1 ? 'bg-primary text-white' : 'bg-gray-200'
                  }`}
                >
                  {idx + 1}
                </div>
                <span className={`text-sm ${step === idx + 1 ? 'text-primary font-medium' : 'text-gray-500'}`}>
                  {label}
                </span>
              </div>
            ))}
          </div>
          <div className="h-2 bg-gray-200 mt-4 rounded-full">
            <div
              className="h-full bg-primary rounded-full transition-all duration-300"
              style={{ width: `${((step - 1) / 2) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold mb-4">Basic Information</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Room Type</label>
                  <select
                    name="roomType"
                    value={formData.roomType}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {['Single', 'Double', 'Triple', 'Dormitory'].map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {['Male', 'Female', 'Co-ed'].map(g => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={4}
                  required
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold mb-4">Location & Facilities</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input
                  type="text"
                  name="location.address"
                  value={formData.location.address}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <input
                    type="text"
                    name="location.city"
                    value={formData.location.city}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
                  <input
                    type="text"
                    name="location.pincode"
                    value={formData.location.pincode}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Near College</label>
                <input
                  type="text"
                  name="location.nearCollege"
                  value={formData.location.nearCollege}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g. 500m from IIT Delhi"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Facilities</label>
                <div className="flex flex-wrap gap-2">
                  {allFacilities.map(facility => (
                    <button
                      key={facility}
                      type="button"
                      onClick={() => handleFacilityToggle(facility)}
                      className={`px-3 py-1 rounded-full border text-sm transition ${
                        formData.facilities.includes(facility)
                          ? 'bg-primary text-white border-primary'
                          : 'bg-white text-gray-600 border-gray-300 hover:border-primary'
                      }`}
                    >
                      {facility}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold mb-4">Media & Rules</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Images (max 8)</label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full px-4 py-2 border rounded-lg"
                />
                {formData.images.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {formData.images.map((img, idx) => (
                      <div key={idx} className="relative">
                        <img src={img} alt="" className="w-20 h-20 object-cover rounded" />
                        <button
                          type="button"
                          onClick={() => removeImage(idx)}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">House Rules</label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="rules.noSmoking"
                      checked={formData.rules.noSmoking}
                      onChange={handleChange}
                      className="rounded text-primary"
                    />
                    <span>No Smoking</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="rules.noGuests"
                      checked={formData.rules.noGuests}
                      onChange={handleChange}
                      className="rounded text-primary"
                    />
                    <span>No Guests</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="rules.noAlcohol"
                      checked={formData.rules.noAlcohol}
                      onChange={handleChange}
                      className="rounded text-primary"
                    />
                    <span>No Alcohol</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Curfew Time</label>
                <input
                  type="text"
                  name="rules.curfewTime"
                  value={formData.rules.curfewTime}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g. 10:00 PM"
                />
              </div>
              <label className="flex items-center space-x-2 mt-4">
                <input
                  type="checkbox"
                  name="isAvailable"
                  checked={formData.isAvailable}
                  onChange={handleChange}
                  className="rounded text-primary"
                />
                <span>Available for booking</span>
              </label>
            </div>
          )}

          <div className="flex justify-between mt-6 pt-6 border-t">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200 transition"
              >
                Back
              </button>
            ) : (
              <div />
            )}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-red-600 transition"
            >
              {loading ? 'Saving...' : step < 3 ? 'Next' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditRoom;
