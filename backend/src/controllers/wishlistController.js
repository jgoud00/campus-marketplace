const WishlistModel = require('../models/wishlistModel');

exports.addToWishlist = async (req, res) => {
  try {
    const listingId = req.params.listingId;
    const userId = req.user.id;

    await WishlistModel.add(userId, listingId);
    res.status(201).json({ success: true, message: 'Added to wishlist' });
  } catch (error) {
    console.error('Wishlist add error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getWishlist = async (req, res) => {
  try {
    const items = await WishlistModel.findByUser(req.user.id);
    res.json({ success: true, count: items.length, items });
  } catch (error) {
    console.error('Wishlist get error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.removeFromWishlist = async (req, res) => {
  try {
    const listingId = req.params.listingId;
    const userId = req.user.id;

    await WishlistModel.remove(userId, listingId);
    res.json({ success: true, message: 'Removed from wishlist' });
  } catch (error) {
    console.error('Wishlist remove error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
