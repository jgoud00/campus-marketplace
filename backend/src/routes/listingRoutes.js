const express = require('express');
const router = express.Router();
const listingController = require('../controllers/listingController');
const { requireAuth } = require('../middleware/authMiddleware');

router.post('/', requireAuth, listingController.createListing);
router.get('/', listingController.getAllListings);
router.get('/:id', listingController.getListingById);
router.put('/:id', requireAuth, listingController.updateListing);
router.delete('/:id', requireAuth, listingController.deleteListing);

module.exports = router;
