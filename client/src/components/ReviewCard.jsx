const ReviewCard = ({ review }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center">
            {review.student?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h4 className="font-medium text-gray-800">{review.student?.name}</h4>
            <p className="text-xs text-gray-500">{review.student?.college || 'Student'}</p>
          </div>
        </div>
        <div className="flex items-center">
          {[1, 2, 3, 4, 5].map((star) => (
            <svg
              key={star}
              className={`w-4 h-4 ${star <= review.rating ? 'text-yellow-400' : 'text-gray-300'} fill-current`}
              viewBox="0 0 20 20"
            >
              <path d="M10 15l-5.878 3.09 1.123-6.545L.49 8.91l6.567-.955L10 0l2.943 7.955 6.567.955-4.755 4.635 1.123 6.545z" />
            </svg>
          ))}
        </div>
      </div>
      <p className="text-gray-600 text-sm">{review.comment}</p>
      <p className="text-xs text-gray-400 mt-2">
        {new Date(review.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
      </p>
    </div>
  );
};

export default ReviewCard;
