const express = require('express');
const { body } = require('express-validator');
const { addReview, getReviews, deleteReview } = require('../controllers/reviewController');
const auth = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

router.post('/:roomId', auth, roleMiddleware('student'), [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('comment').notEmpty().withMessage('Comment is required')
], addReview);

router.get('/:roomId', getReviews);
router.delete('/:reviewId', auth, deleteReview);

module.exports = router;
