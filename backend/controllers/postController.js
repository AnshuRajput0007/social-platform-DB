
const pool = require("../db/db");

exports.createPost = async (req, res) => {
  const post = await pool.query(
    "INSERT INTO Posts (user_id, content) VALUES ($1,$2) RETURNING *",
    [req.user.id, req.body.content]
  );

  res.json(post.rows[0]);
};

exports.getPosts = async (req, res) => {
  const posts = await pool.query(
    "SELECT p.*, u.username FROM Posts p JOIN Users u ON p.user_id=u.user_id"
  );

  res.json(posts.rows);
};

exports.likePost = async (req, res) => {
  await pool.query(
    "INSERT INTO Likes (user_id, post_id) VALUES ($1,$2) ON CONFLICT DO NOTHING",
    [req.user.id, req.params.id]
  );

  res.json({ msg: "Liked" });
};