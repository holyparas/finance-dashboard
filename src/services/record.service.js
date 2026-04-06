const pool = require("../config/db");

exports.createRecord = async (data, userId) => {
  const { amount, type, category, note } = data;

  const result = await pool.query(
    `INSERT INTO records (amount, type, category, note)
    VALUES ($1, $2, $3, $4)
    RETURNING *`,
    [amount, type, category, note],
  );

  return result.rows[0];
};

exports.getAllRecords = async (userId, queryParams) => {
  let query = "SELECT * FROM records";
  const values = [];

  //to filter based on TYPE
  if (queryParams.type) {
    query += " AND type = $1";
    values.push(queryParams.type);
  }

  const result = await pool.query(query, values);
  return result.rows;
};

exports.getRecordById = async (id) => {
  const result = await pool.query("SELECT * FROM records WHERE id = $1", [id]);

  if (result.rowCount === 0) {
    throw new Error("Record not found");
  }

  return result.rows[0];
};

exports.updateRecord = async (id, data) => {
  const fields = [];
  const values = [];
  let index = 1;

  if (data.amount !== undefined) {
    fields.push(`amount = $${index++}`);
    values.push(data.amount);
  }

  if (data.type !== undefined) {
    fields.push(`type = $${index++}`);
    values.push(data.type);
  }

  if (data.category !== undefined) {
    fields.push(`category = $${index++}`);
    values.push(data.category);
  }

  if (data.note !== undefined) {
    fields.push(`note = $${index++}`);
    values.push(data.note);
  }

  if (fields.length === 0) {
    throw new Error("No fields to update");
  }

  values.push(id);

  const query = `
    UPDATE records
    SET ${fields.join(", ")}
    WHERE id = $${index++}
    RETURNING *
  `;

  const result = await pool.query(query, values);

  if (result.rowCount === 0) {
    throw new Error("Record not found or not authorized");
  }

  return result.rows[0];
};

exports.deleteRecord = async (id) => {
  const result = await pool.query("DELETE FROM records WHERE id = $1 ", [id]);

  if (result.rowCount === 0) {
    throw new Error("Record not found or not authorized");
  }

  return true;
};
