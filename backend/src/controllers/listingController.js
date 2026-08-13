const ListingModel = require('../models/listingModel');

exports.createListing = async (req, res) => {
  try {
    const { title, description, price, category, condition } = req.body;
    
    // Basic validation
    if (!title || !price || !category || !condition) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      });
    }

    if (price < 0) {
      return res.status(400).json({
        success: false,
        message: 'Price must be greater than or equal to 0'
      });
    }

    req.body.seller_id = req.user.id;
    const listing = await ListingModel.create(req.body);
    res.status(201).json({
      success: true,
      listing
    });
  } catch (error) {
    console.error('Create listing error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

exports.getAllListings = async (req, res) => {
  try {
    const listings = await ListingModel.findAll(req.query);
    res.json({
      success: true,
      count: listings.length,
      listings
    });
  } catch (error) {
    console.error('Get listings error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

exports.getListingById = async (req, res) => {
  try {
    const listing = await ListingModel.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found'
      });
    }
    res.json({
      success: true,
      listing
    });
  } catch (error) {
    console.error('Get listing by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

exports.updateListing = async (req, res) => {
  try {
    const existingListing = await ListingModel.findById(req.params.id);
    if (!existingListing) {
      return res.status(404).json({ success: false, message: 'Listing not found' });
    }

    if (existingListing.seller_id !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Forbidden: You can only update your own listings' });
    }

    const listing = await ListingModel.update(req.params.id, req.body);
    res.json({
      success: true,
      listing
    });
  } catch (error) {
    console.error('Update listing error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

exports.deleteListing = async (req, res) => {
  try {
    const existingListing = await ListingModel.findById(req.params.id);
    if (!existingListing) {
      return res.status(404).json({ success: false, message: 'Listing not found' });
    }

    if (existingListing.seller_id !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Forbidden: You can only delete your own listings' });
    }

    await ListingModel.delete(req.params.id);
    res.json({
      success: true,
      message: 'Listing deleted successfully'
    });
  } catch (error) {
    console.error('Delete listing error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};
