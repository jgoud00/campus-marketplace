const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const { requireAuth } = require('../middleware/authMiddleware');

router.post('/', requireAuth, reportController.createReport);
router.get('/', requireAuth, reportController.getReports); // Assume this might be admin later

module.exports = router;
