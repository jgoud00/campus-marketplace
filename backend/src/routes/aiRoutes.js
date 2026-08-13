const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const { requireAuth } = require('../middleware/authMiddleware');

router.post('/price-suggestion', requireAuth, aiController.getPriceSuggestion);

module.exports = router;
