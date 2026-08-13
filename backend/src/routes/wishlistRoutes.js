const express = require('express');
const router = express.Router();
const wishlistController = require('../controllers/wishlistController');
const { requireAuth } = require('../middleware/authMiddleware');

router.post('/:listingId', requireAuth, wishlistController.addToWishlist);
router.get('/', requireAuth, wishlistController.getWishlist);
router.delete('/:listingId', requireAuth, wishlistController.removeFromWishlist);

module.exports = router;
