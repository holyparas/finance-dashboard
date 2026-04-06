const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

const USERS_TABLE = `
  CREATE TABLE IF NOT EXISTS users(
  id SERIAL primary key,
  email text UNIQUE,
  password text,
  status text,
  role text ) `;

//to be added
const RECORDS_TABLE = `
  CREATE TABLE IF NOT EXISTS records(
  id SERIAL PRIMARY KEY,
  amount NUMERIC(10,2) NOT NULL,
  type TEXT CHECK (type IN('income','expense')) NOT NULL,
  category TEXT NOT NULL,
  note TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`;

const init = async () => {
  await pool.query(USERS_TABLE);
  await pool.query(RECORDS_TABLE);
};

module.exports = pool;
