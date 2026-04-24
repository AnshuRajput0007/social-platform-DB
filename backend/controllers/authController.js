
const pool = require("../db/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  const { username, email, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  const result = await pool.query(
    "INSERT INTO Users (username, email, password_hash) VALUES ($1,$2,$3) RETURNING *",
    [username, email, hashed]
  );

  res.json(result.rows[0]);
};

exports.login = async (req, res) => {
  const user = await pool.query(
    "SELECT * FROM Users WHERE email=$1",
    [req.body.email]
  );

  const valid = await bcrypt.compare(req.body.password, user.rows[0].password_hash);

  if (!valid) return res.status(400).json({ msg: "Invalid credentials" });

  const token = jwt.sign({ id: user.rows[0].user_id }, "secret");

  res.json({ token });
};