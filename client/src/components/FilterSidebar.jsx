const FilterSidebar = ({ filters, setFilters, onApply }) => {
  const facilities = ['WiFi', 'AC', 'Food', 'Laundry', 'Parking', 'CCTV', 'Gym', 'Power Backup', 'Study Room', 'TV'];
  const roomTypes = ['Single', 'Double', 'Triple', 'Dormitory'];
  const genders = ['Male', 'Female', 'Co-ed'];

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="font-semibold text-lg mb-4">Filters</h3>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
          <div className="flex gap-2 items-center">
            <input
              type="number"
              placeholder="Min"
              value={filters.minPrice || ''}
              onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
            <span className="text-gray-400">-</span>
            <input
              type="number"
              placeholder="Max"
              value={filters.maxPrice || ''}
              onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Room Type</label>
          <div className="space-y-2">
            {roomTypes.map((type) => (
              <label key={type} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="roomType"
                  checked={filters.roomType === type}
                  onChange={() => setFilters({ ...filters, roomType: type })}
                  className="text-primary"
                />
                <span className="text-sm text-gray-600">{type}</span>
              </label>
            ))}
            {roomTypes.length > 0 && (
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="roomType"
                  checked={!filters.roomType}
                  onChange={() => setFilters({ ...filters, roomType: '' })}
                  className="text-primary"
                />
                <span className="text-sm text-gray-600">All</span>
              </label>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
          <div className="space-y-2">
            {genders.map((g) => (
              <label key={g} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  checked={filters.gender === g}
                  onChange={() => setFilters({ ...filters, gender: g })}
                  className="text-primary"
                />
                <span className="text-sm text-gray-600">{g}</span>
              </label>
            ))}
            {!filters.gender && (
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  checked={true}
                  onChange={() => setFilters({ ...filters, gender: '' })}
                  className="text-primary"
                />
                <span className="text-sm text-gray-600">All</span>
              </label>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Facilities</label>
          <div className="flex flex-wrap gap-2">
            {facilities.map((facility) => (
              <button
                key={facility}
                onClick={() => {
                  const current = filters.facilities || [];
                  const updated = current.includes(facility)
                    ? current.filter((f) => f !== facility)
                    : [...current, facility];
                  setFilters({ ...filters, facilities: updated });
                }}
                className={`text-xs px-3 py-1 rounded-full border transition ${
                  (filters.facilities || []).includes(facility)
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white text-gray-600 border-gray-300 hover:border-primary'
                }`}
              >
                {facility}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
          <select
            value={filters.sort || ''}
            onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          >
            <option value="">Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>

        <button
          onClick={onApply}
          className="w-full bg-primary text-white py-2 rounded-lg hover:bg-red-600 transition"
        >
          Apply Filters
        </button>

        <button
          onClick={() => setFilters({})}
          className="w-full bg-gray-100 text-gray-600 py-2 rounded-lg hover:bg-gray-200 transition"
        >
          Clear All
        </button>
      </div>
    </div>
  );
};

export default FilterSidebar;
