const ReportModel = require('../models/reportModel');

exports.createReport = async (req, res) => {
  try {
    const { listing_id, reason } = req.body;
    const userId = req.user.id;

    if (!listing_id || !reason) {
      return res.status(400).json({ success: false, message: 'Listing ID and reason are required' });
    }

    const report = await ReportModel.create({ userId, listingId: listing_id, reason });
    res.status(201).json({ success: true, message: 'Report submitted', report });
  } catch (error) {
    console.error('Report create error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getReports = async (req, res) => {
  try {
    // Note: In a real app, this should be admin-only
    const reports = await ReportModel.findAll();
    res.json({ success: true, count: reports.length, reports });
  } catch (error) {
    console.error('Report get error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
