exports.getPriceSuggestion = (req, res) => {
  try {
    const { title, category, condition, originalPrice } = req.body;

    if (!originalPrice || originalPrice <= 0) {
      return res.status(400).json({ success: false, message: 'Original price is required and must be > 0' });
    }

    let multiplier = 0.5; // Default 50%

    // Very simple heuristic
    if (condition === 'Like New' || condition === 'Excellent') {
      multiplier = 0.8;
    } else if (condition === 'Good') {
      multiplier = 0.6;
    } else if (condition === 'Fair') {
      multiplier = 0.4;
    } else if (condition === 'Poor') {
      multiplier = 0.2;
    }

    if (category === 'Electronics') {
      multiplier -= 0.1; // Electronics depreciate faster
    } else if (category === 'Books') {
      multiplier += 0.1; // Books hold value slightly better
    }

    let suggestedPrice = Math.round(originalPrice * multiplier);
    
    // Ensure bounds make sense
    if (suggestedPrice < 0) suggestedPrice = 0;
    
    const suggestedMin = Math.round(suggestedPrice * 0.85);
    const suggestedMax = Math.round(suggestedPrice * 1.15);

    res.json({
      success: true,
      suggestedMin,
      suggestedMax,
      suggestedPrice
    });
  } catch (error) {
    console.error('AI Price error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
