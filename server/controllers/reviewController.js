const { validationResult } = require('express-validator');
const Review = require('../models/Review');
const Room = require('../models/Room');

exports.addReview = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const { rating, comment } = req.body;
    const roomId = req.params.roomId;
    const studentId = req.user._id;

    const room = await Room.findById(roomId);
    if (!room) return res.status(404).json({ message: 'Room not found.' });

    const existingReview = await Review.findOne({ room: roomId, student: studentId });
    if (existingReview) {
      return res.status(400).json({ message: 'You have already reviewed this room.' });
    }

    const review = await Review.create({ room: roomId, student: studentId, rating, comment });

    const reviews = await Review.find({ room: roomId });
    const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
    await Room.findByIdAndUpdate(roomId, { rating: Number(avgRating.toFixed(1)), reviewCount: reviews.length });

    const populatedReview = await Review.findById(review._id).populate('student', 'name avatar');
    res.status(201).json({ success: true, data: populatedReview });
  } catch (error) {
    next(error);
  }
};

exports.getReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ room: req.params.roomId })
      .populate('student', 'name avatar college')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: reviews });
  } catch (error) {
    next(error);
  }
};

exports.deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.reviewId);
    if (!review) return res.status(404).json({ message: 'Review not found.' });

    if (review.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this review.' });
    }

    await review.deleteOne();

    const reviews = await Review.find({ room: review.room });
    const avgRating = reviews.length > 0
      ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
      : 0;
    await Room.findByIdAndUpdate(review.room, { rating: Number(avgRating.toFixed(1)), reviewCount: reviews.length });

    res.json({ success: true, message: 'Review deleted successfully.' });
  } catch (error) {
    next(error);
  }
};
