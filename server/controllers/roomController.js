const { validationResult } = require('express-validator');
const Room = require('../models/Room');
const Review = require('../models/Review');

exports.getRooms = async (req, res, next) => {
  try {
    const { search, city, minPrice, maxPrice, roomType, gender, facilities, sort, page = 1, limit = 12 } = req.query;

    const query = { isAvailable: true };

    if (search) {
      query.$or = [
        { 'location.city': { $regex: search, $options: 'i' } },
        { 'location.nearCollege': { $regex: search, $options: 'i' } },
        { title: { $regex: search, $options: 'i' } }
      ];
    }

    if (city) query['location.city'] = { $regex: city, $options: 'i' };
    if (minPrice) query.price = { ...query.price, $gte: Number(minPrice) };
    if (maxPrice) query.price = { ...query.price, $lte: Number(maxPrice) };
    if (roomType) query.roomType = roomType;
    if (gender) query.gender = gender;
    if (facilities) {
      const facilityList = facilities.split(',').map(f => f.trim());
      query.facilities = { $all: facilityList };
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'price_asc') sortOption = { price: 1 };
    if (sort === 'price_desc') sortOption = { price: -1 };
    if (sort === 'rating') sortOption = { rating: -1 };

    const skip = (Number(page) - 1) * Number(limit);

    const [rooms, total] = await Promise.all([
      Room.find(query)
        .populate('owner', 'name avatar phone')
        .sort(sortOption)
        .skip(skip)
        .limit(Number(limit)),
      Room.countDocuments(query)
    ]);

    res.json({
      success: true,
      data: rooms,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(total / Number(limit)),
        totalRooms: total,
        hasMore: skip + rooms.length < total
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.getRoom = async (req, res, next) => {
  try {
    const room = await Room.findById(req.params.id).populate('owner', 'name avatar phone email college createdAt');
    if (!room) return res.status(404).json({ message: 'Room not found.' });

    const reviews = await Review.find({ room: room._id }).populate('student', 'name avatar').sort({ createdAt: -1 });

    res.json({ success: true, data: { ...room.toObject(), reviews } });
  } catch (error) {
    next(error);
  }
};

exports.createRoom = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    req.body.owner = req.user._id;
    const room = await Room.create(req.body);

    res.status(201).json({ success: true, data: room });
  } catch (error) {
    next(error);
  }
};

exports.updateRoom = async (req, res, next) => {
  try {
    let room = await Room.findById(req.params.id);
    if (!room) return res.status(404).json({ message: 'Room not found.' });

    if (room.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this room.' });
    }

    room = await Room.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.json({ success: true, data: room });
  } catch (error) {
    next(error);
  }
};

exports.deleteRoom = async (req, res, next) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) return res.status(404).json({ message: 'Room not found.' });

    if (room.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this room.' });
    }

    await room.deleteOne();
    await Review.deleteMany({ room: room._id });

    res.json({ success: true, message: 'Room deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

exports.getMyRooms = async (req, res, next) => {
  try {
    const rooms = await Room.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, data: rooms });
  } catch (error) {
    next(error);
  }
};
