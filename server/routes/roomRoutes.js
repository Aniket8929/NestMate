const express = require('express');
const { body } = require('express-validator');
const { getRooms, getRoom, createRoom, updateRoom, deleteRoom, getMyRooms } = require('../controllers/roomController');
const auth = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', getRooms);
router.get('/owner/my-rooms', auth, roleMiddleware('owner'), getMyRooms);
router.get('/:id', getRoom);

router.post('/', auth, roleMiddleware('owner'), [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('price').isNumeric().withMessage('Price must be a number'),
  body('location.address').notEmpty().withMessage('Address is required'),
  body('location.city').notEmpty().withMessage('City is required'),
  body('roomType').isIn(['Single', 'Double', 'Triple', 'Dormitory']).withMessage('Invalid room type'),
  body('gender').isIn(['Male', 'Female', 'Co-ed']).withMessage('Invalid gender')
], createRoom);

router.put('/:id', auth, roleMiddleware('owner'), updateRoom);
router.delete('/:id', auth, roleMiddleware('owner'), deleteRoom);

module.exports = router;
