const pool = require('../config/db');

class WishlistModel {
  static async add(userId, listingId) {
    const query = `
      INSERT INTO wishlists (user_id, listing_id, created_at)
      VALUES ($1, $2, NOW())
      ON CONFLICT DO NOTHING
      RETURNING *;
    `;
    const { rows } = await pool.query(query, [userId, listingId]);
    return rows[0];
  }

  static async findByUser(userId) {
    const query = `
      SELECT w.id as wishlist_id, l.*, u.name as seller_name, u.avatar_url as seller_avatar, u.created_at as seller_joined_date
      FROM wishlists w
      JOIN listings l ON w.listing_id = l.id
      JOIN users u ON l.seller_id = u.id
      WHERE w.user_id = $1
      ORDER BY w.created_at DESC;
    `;
    const { rows } = await pool.query(query, [userId]);
    return rows;
  }

  static async remove(userId, listingId) {
    const query = 'DELETE FROM wishlists WHERE user_id = $1 AND listing_id = $2 RETURNING *;';
    const { rows } = await pool.query(query, [userId, listingId]);
    return rows[0];
  }
}

module.exports = WishlistModel;
