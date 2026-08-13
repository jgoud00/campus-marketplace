const pool = require('../config/db');

class ListingModel {
  static async create(listing) {
    const { title, description, price, category, condition, image_url = null, seller_id = 1 } = listing;
    const query = `
      INSERT INTO listings (title, description, price, category, condition, image_url, seller_id, created_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
      RETURNING *;
    `;
    const values = [title, description, price, category, condition, image_url, seller_id];
    const { rows } = await pool.query(query, values);
    
    // Fetch the full record with seller info to return
    return this.findById(rows[0].id);
  }

  static async findAll(filters) {
    const { search, category, minPrice, maxPrice, sort } = filters;
    let query = `
      SELECT l.*, u.name as seller_name, u.avatar_url as seller_avatar, u.created_at as seller_joined_date
      FROM listings l
      JOIN users u ON l.seller_id = u.id
      WHERE 1=1
    `;
    const values = [];
    let paramIndex = 1;

    if (search) {
      query += ` AND (l.title ILIKE $${paramIndex} OR l.description ILIKE $${paramIndex})`;
      values.push(`%${search}%`);
      paramIndex++;
    }

    if (category) {
      query += ` AND l.category = $${paramIndex}`;
      values.push(category);
      paramIndex++;
    }

    if (minPrice) {
      query += ` AND l.price >= $${paramIndex}`;
      values.push(minPrice);
      paramIndex++;
    }

    if (maxPrice) {
      query += ` AND l.price <= $${paramIndex}`;
      values.push(maxPrice);
      paramIndex++;
    }

    if (sort === 'price_asc') {
      query += ' ORDER BY l.price ASC';
    } else if (sort === 'price_desc') {
      query += ' ORDER BY l.price DESC';
    } else if (sort === 'oldest') {
      query += ' ORDER BY l.created_at ASC';
    } else {
      // Default newest
      query += ' ORDER BY l.created_at DESC';
    }

    const { rows } = await pool.query(query, values);
    return rows;
  }

  static async findById(id) {
    const query = `
      SELECT l.*, u.name as seller_name, u.avatar_url as seller_avatar, u.created_at as seller_joined_date
      FROM listings l
      JOIN users u ON l.seller_id = u.id
      WHERE l.id = $1
    `;
    const { rows } = await pool.query(query, [id]);
    return rows[0];
  }

  static async update(id, listing) {
    const { title, description, price, category, condition, image_url } = listing;
    // Assuming partial updates for simplicity, but we will require full for now
    const query = `
      UPDATE listings 
      SET title = COALESCE($1, title),
          description = COALESCE($2, description),
          price = COALESCE($3, price),
          category = COALESCE($4, category),
          condition = COALESCE($5, condition),
          image_url = COALESCE($6, image_url)
      WHERE id = $7
      RETURNING *;
    `;
    const values = [title, description, price, category, condition, image_url, id];
    await pool.query(query, values);
    return this.findById(id);
  }

  static async delete(id) {
    const query = 'DELETE FROM listings WHERE id = $1 RETURNING *';
    const { rows } = await pool.query(query, [id]);
    return rows[0];
  }
}

module.exports = ListingModel;
