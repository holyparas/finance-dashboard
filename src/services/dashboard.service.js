const pool = require("../config/db");

exports.getSummary = async () => {
  const result = await pool.query(`
    SELECT
      SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) AS total_income,
      SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) AS total_expense
    FROM records
  `);

  const row = result.rows[0];

  const totalIncome = Number(row.total_income) || 0;
  const totalExpense = Number(row.total_expense) || 0;

  return {
    totalIncome,
    totalExpense,
    netBalance: totalIncome - totalExpense,
  };
};

exports.getCategoryBreakdown = async () => {
  const result = await pool.query(`
    SELECT category, SUM(amount) AS total
    FROM records
    GROUP BY category
  `);

  return result.rows;
};

exports.getTrends = async () => {
  const result = await pool.query(`
    SELECT
      DATE_TRUNC('month', created_at) AS month,
      SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) AS income,
      SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) AS expense
    FROM records
    GROUP BY month
    ORDER BY month ASC
  `);

  return result.rows;
};

exports.getRecentActivity = async () => {
  const result = await pool.query(`
    SELECT *
    FROM records
    ORDER BY created_at DESC
    LIMIT 5
  `);

  return result.rows;
};
