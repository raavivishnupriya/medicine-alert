const pool = require("../config/db");

exports.getStats = async (req, res) => {
  try {
    const totalResult = await pool.query(
      "SELECT COUNT(*) FROM medicines"
    );

    const expiringSoonResult = await pool.query(`
      SELECT COUNT(*) FROM medicines
      WHERE expiry_date BETWEEN CURRENT_DATE
      AND CURRENT_DATE + INTERVAL '30 days'
    `);

    const expiredResult = await pool.query(`
      SELECT COUNT(*) FROM medicines
      WHERE expiry_date < CURRENT_DATE
    `);

    res.json({
      totalMedicines: parseInt(totalResult.rows[0].count),
      expiringSoon: parseInt(expiringSoonResult.rows[0].count),
      expired: parseInt(expiredResult.rows[0].count),
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};