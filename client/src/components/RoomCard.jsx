import { Link } from 'react-router-dom';

const RoomCard = ({ room }) => {
  return (
    <Link
      to={`/rooms/${room._id}`}
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
    >
      <div className="relative h-48">
        <img
          src={room.images?.[0] || 'https://via.placeholder.com/400x300'}
          alt={room.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {room.isAvailable && (
          <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
            Available
          </span>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-500">{room.location?.city}</span>
          <div className="flex items-center">
            <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
              <path d="M10 15l-5.878 3.09 1.123-6.545L.49 8.91l6.567-.955L10 0l2.943 7.955 6.567.955-4.755 4.635 1.123 6.545z" />
            </svg>
            <span className="text-sm ml-1 text-gray-600">{room.rating?.toFixed(1) || '0'}</span>
            <span className="text-xs text-gray-400 ml-1">({room.reviewCount || 0})</span>
          </div>
        </div>

        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-1">{room.title}</h3>

        <div className="flex flex-wrap gap-1 mb-3">
          {room.facilities?.slice(0, 3).map((facility, idx) => (
            <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
              {facility}
            </span>
          ))}
          {room.facilities?.length > 3 && (
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
              +{room.facilities.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-primary">₹{room.price}</span>
            <span className="text-gray-500 text-sm">/month</span>
          </div>
          <span className="text-xs text-gray-500">{room.roomType}</span>
        </div>
      </div>
    </Link>
  );
};

export default RoomCard;
