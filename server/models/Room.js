const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  location: {
    address: { type: String, required: true },
    city: { type: String, required: true },
    pincode: { type: String },
    nearCollege: { type: String }
  },
  roomType: {
    type: String,
    enum: ['Single', 'Double', 'Triple', 'Dormitory'],
    required: true
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Co-ed'],
    required: true
  },
  facilities: [{
    type: String,
    enum: ['WiFi', 'AC', 'Food', 'Laundry', 'Parking', 'CCTV', 'Gym', 'Power Backup', 'Study Room', 'TV']
  }],
  images: [{
    type: String
  }],
  video: {
    type: String
  },
  rules: {
    noSmoking: { type: Boolean, default: false },
    noGuests: { type: Boolean, default: false },
    noAlcohol: { type: Boolean, default: false },
    curfewTime: { type: String }
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviewCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

roomSchema.index({ 'location.city': 1 });
roomSchema.index({ price: 1 });
roomSchema.index({ rating: -1 });

module.exports = mongoose.model('Room', roomSchema);
