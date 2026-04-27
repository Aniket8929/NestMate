import { useState } from 'react';

const ImageGallery = ({ images, title }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showLightbox, setShowLightbox] = useState(false);

  if (!images || images.length === 0) {
    return (
      <div className="w-full h-96 bg-gray-200 rounded-xl flex items-center justify-center">
        <span className="text-gray-500">No images available</span>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-4 gap-2 h-96 rounded-xl overflow-hidden">
        <div className="col-span-4 md:col-span-2 md:row-span-2" onClick={() => setShowLightbox(true)}>
          <img
            src={images[currentIndex]}
            alt={`${title} - 1`}
            className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition"
          />
        </div>
        {images.slice(1, 5).map((img, idx) => (
          <div key={idx} onClick={() => setCurrentIndex(idx + 1)}>
            <img
              src={img}
              alt={`${title} - ${idx + 2}`}
              className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition"
            />
          </div>
        ))}
      </div>

      {images.length > 5 && (
        <button
          onClick={() => setShowLightbox(true)}
          className="mt-2 text-primary font-medium hover:underline"
        >
          View all {images.length} photos
        </button>
      )}

      {showLightbox && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <button
            onClick={() => setShowLightbox(false)}
            className="absolute top-4 right-4 text-white text-3xl"
          >
            &times;
          </button>
          <button
            onClick={() => setCurrentIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
            className="absolute left-4 text-white text-3xl"
          >
            &lt;
          </button>
          <img src={images[currentIndex]} alt={`${title} - ${currentIndex + 1}`} className="max-w-full max-h-full" />
          <button
            onClick={() => setCurrentIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
            className="absolute right-4 text-white text-3xl"
          >
            &gt;
          </button>
          <div className="absolute bottom-4 flex space-x-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-3 h-3 rounded-full ${idx === currentIndex ? 'bg-white' : 'bg-gray-500'}`}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default ImageGallery;
