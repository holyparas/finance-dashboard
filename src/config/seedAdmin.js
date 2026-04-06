const pool = require("./db");
const bcrypt = require("bcrypt");

const addAdmin = async () => {
  const hashed = await bcrypt.hash("password", 10);

  const res = await pool.query(
    "INSERT INTO users (email, password, status, role) VALUES ($1, $2, $3, $4) RETURNING id, email, status, role",
    ["admin@admin.com", hashed, "active", "admin"],
  );
  console.log("admin added: ", res.rows[0]);
};
