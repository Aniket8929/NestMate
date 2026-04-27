import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import RoomCard from '../components/RoomCard';

const Home = () => {
  const [featuredRooms, setFeaturedRooms] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    api.get('/api/rooms?limit=6&sort=rating').then(res => setFeaturedRooms(res.data.data));
  }, []);

  const cities = [
    { name: 'Delhi', icon: '🏛️' },
    { name: 'Mumbai', icon: '🌆' },
    { name: 'Bangalore', icon: '🏙️' },
    { name: 'Pune', icon: '🎓' },
    { name: 'Chennai', icon: '🌴' },
    { name: 'Hyderabad', icon: '🏯' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-red-400 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your Perfect Student Home</h1>
          <p className="text-xl mb-8 opacity-90">PGs, Hostels & Rooms near top colleges</p>

          <div className="max-w-2xl mx-auto bg-white rounded-lg p-2 flex">
            <input
              type="text"
              placeholder="Search by city or college..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none"
            />
            <Link
              to={`/rooms?search=${searchQuery}`}
              className="bg-secondary text-white px-8 py-3 rounded-lg hover:bg-teal-600 transition font-medium"
            >
              Search
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Cities */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-10">Popular Cities</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {cities.map((city) => (
              <Link
                key={city.name}
                to={`/rooms?city=${city.name}`}
                className="flex flex-col items-center p-6 rounded-xl hover:bg-gray-50 transition"
              >
                <span className="text-4xl mb-3">{city.icon}</span>
                <span className="font-medium text-gray-700">{city.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">Top Rated Rooms</h2>
          {featuredRooms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredRooms.map((room) => (
                <RoomCard key={room._id} room={room} />
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-10">No rooms available yet</p>
          )}
          <div className="text-center mt-8">
            <Link
              to="/rooms"
              className="inline-block bg-primary text-white px-8 py-3 rounded-lg hover:bg-red-600 transition"
            >
              Browse All Rooms
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔍</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Search & Compare</h3>
              <p className="text-gray-600">Browse through hundreds of rooms filtered by location, price and facilities</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📞</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Contact Owners</h3>
              <p className="text-gray-600">Connect directly with property owners via call or WhatsApp</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🏠</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Move In</h3>
              <p className="text-gray-600">Book your room and move into your new home with ease</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">NestMate</h3>
              <p className="text-gray-400">Your trusted platform for student accommodation</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/rooms" className="hover:text-white">Browse Rooms</Link></li>
                <li><Link to="/register" className="hover:text-white">Sign Up</Link></li>
                <li><Link to="/login" className="hover:text-white">Login</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Owners</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/register" className="hover:text-white">List Your Property</Link></li>
                <li><Link to="/dashboard" className="hover:text-white">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-gray-400">support@nestmate.com</p>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 NestMate. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
