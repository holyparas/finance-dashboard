const pool = require("../config/db");
const bcrypt = require("bcrypt");

//can do validation checks against the database, unique emails, etc
exports.createUser = async (userData) => {
  console.log("userdata: ", userData);
  let { email, password, status, role } = userData;

  //encrypt password
  const hash = await bcrypt.hash(password, 10);

  password = hash;

  const text = `INSERT INTO users(email, password, status, role) VALUES($1, $2, $3, $4) RETURNING *`;
  const values = [email, password, status, role];
  const res = await pool.query(text, values);
  return res.rows[0];
};

exports.getUser = async (userId) => {
  const text = `SELECT id,email,status,role FROM users WHERE id=$1`;
  const value = [userId];

  const res = await pool.query(text, value);
  return res.rows[0];
};

exports.getUsers = async () => {
  const text = `SELECT id,email,status,role FROM users`;

  const res = await pool.query(text);
  return res.rows;
};
exports.deleteUser = async (userId) => {
  const text = `DELETE FROM users WHERE id = $1`;
  const value = [userId];

  const res = await pool.query(text, value);
  if (res.rowCount == 0) {
    const err = new Error("User not found");
    err.status = 404;
    throw err;
  }
  return true;
};

exports.updateRole = async (id, role) => {
  const text = `UPDATE users SET role = $1 WHERE id = $2`;
  const value = [role, id];

  const res = await pool.query(text, value);
  if (res.rowCount == 0) {
    const err = new Error("User not found");
    err.status = 404;
    throw err;
  }
  return res.rows[0];
};

exports.updatePassword = async (id, password) => {
  const hash = await bcrypt.hash(password, 10);
  const text =
    "UPDATE users SET password = $1 WHERE id = $2 RETURNING id,email,role,status";
  const values = [hash, id];

  const res = await pool.query(text, values);
  if (res.rowCount == 0) {
    const err = new Error("User not found");
    err.status = 404;
    throw err;
  }
  return res.rows[0];
};
