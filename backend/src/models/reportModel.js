const pool = require('../config/db');

class ReportModel {
  static async create(report) {
    const { userId, listingId, reason } = report;
    const query = `
      INSERT INTO reports (user_id, listing_id, reason, created_at)
      VALUES ($1, $2, $3, NOW())
      RETURNING *;
    `;
    const { rows } = await pool.query(query, [userId, listingId, reason]);
    return rows[0];
  }

  static async findAll() {
    const query = `
      SELECT r.id as report_id, r.reason, r.created_at, u.email as reported_by, l.title as listing_title
      FROM reports r
      JOIN users u ON r.user_id = u.id
      JOIN listings l ON r.listing_id = l.id
      ORDER BY r.created_at DESC;
    `;
    const { rows } = await pool.query(query);
    return rows;
  }
}

module.exports = ReportModel;
