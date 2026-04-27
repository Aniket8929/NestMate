import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import ImageGallery from '../components/ImageGallery';
import ReviewCard from '../components/ReviewCard';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const RoomDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [room, setRoom] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState(5);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const res = await api.get(`/api/rooms/${id}`);
        setRoom(res.data.data);
        setReviews(res.data.data.reviews || []);
      } catch (error) {
        toast.error('Failed to load room details');
      } finally {
        setLoading(false);
      }
    };
    fetchRoom();
  }, [id]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post(`/api/reviews/${id}`, { rating, comment: reviewText });
      setReviews([res.data.data, ...reviews]);
      setReviewText('');
      setRating(5);
      toast.success('Review added successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add review');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Room not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <Link to="/rooms" className="text-primary hover:underline mb-4 inline-block">
          ← Back to rooms
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <ImageGallery images={room.images} title={room.title} />

            {room.video && (
              <div className="mt-6">
                <h3 className="font-semibold text-lg mb-3">Video Tour</h3>
                <video src={room.video} controls className="w-full rounded-lg" />
              </div>
            )}

            <div className="bg-white rounded-xl shadow-md p-6 mt-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">{room.title}</h1>
                  <p className="text-gray-500 flex items-center mt-1">
                    📍 {room.location?.address}, {room.location?.city}
                    {room.location?.nearCollege && ` • ${room.location.nearCollege}`}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-primary">₹{room.price}</span>
                  <span className="text-gray-500">/month</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">{room.roomType}</span>
                <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">{room.gender}</span>
                {room.facilities?.map((f, i) => (
                  <span key={i} className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-sm">
                    {f}
                  </span>
                ))}
              </div>

              <h3 className="font-semibold text-lg mb-2">Description</h3>
              <p className="text-gray-600 mb-6">{room.description}</p>

              <h3 className="font-semibold text-lg mb-3">House Rules</h3>
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                {room.rules?.noSmoking && <span>🚭 No Smoking</span>}
                {room.rules?.noGuests && <span>🚪 No Guests</span>}
                {room.rules?.noAlcohol && <span>🍺 No Alcohol</span>}
                {room.rules?.curfewTime && <span>⏰ Curfew: {room.rules.curfewTime}</span>}
              </div>
            </div>

            {/* Reviews Section */}
            <div className="bg-white rounded-xl shadow-md p-6 mt-6">
              <h3 className="font-semibold text-lg mb-4">
                Reviews ({reviews.length})
                <span className="ml-2 text-yellow-500">
                  {'★'.repeat(Math.round(room.rating || 0))}
                  {'☆'.repeat(5 - Math.round(room.rating || 0))}
                </span>
              </h3>

              {reviews.length > 0 ? (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <ReviewCard key={review._id} review={review} />
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No reviews yet</p>
              )}

              {user?.role === 'student' && (
                <form onSubmit={handleSubmitReview} className="mt-6 pt-6 border-t">
                  <h4 className="font-medium mb-3">Add a Review</h4>
                  <div className="flex items-center mb-3">
                    <span className="mr-3 text-sm">Rating:</span>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className={`text-2xl ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                  <textarea
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Share your experience..."
                    className="w-full p-3 border rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-primary"
                    rows={3}
                    required
                  />
                  <button
                    type="submit"
                    className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-red-600 transition"
                  >
                    Submit Review
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Owner Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <h3 className="font-semibold text-lg mb-4">Contact Owner</h3>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl">
                  {room.owner?.name?.charAt(0)}
                </div>
                <div>
                  <h4 className="font-medium">{room.owner?.name}</h4>
                  <p className="text-sm text-gray-500">
                    Member since {new Date(room.owner?.createdAt).getFullYear()}
                  </p>
                </div>
              </div>

              {room.owner?.phone && (
                <a
                  href={`tel:${room.owner.phone}`}
                  className="block w-full bg-primary text-white text-center py-3 rounded-lg hover:bg-red-600 transition mb-2"
                >
                  📞 Call Owner
                </a>
              )}
              {room.owner?.phone && (
                <a
                  href={`https://wa.me/91${room.owner.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-green-500 text-white text-center py-3 rounded-lg hover:bg-green-600 transition mb-2"
                >
                  💬 WhatsApp
                </a>
              )}
              <button className="block w-full bg-secondary text-white text-center py-3 rounded-lg hover:bg-teal-600 transition">
                📩 Request Booking
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetail;
