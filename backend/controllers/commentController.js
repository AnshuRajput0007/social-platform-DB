const pool = require("../db/db");

const addComment = async (req, res) => {
  try {
    const result = await pool.query(
      "INSERT INTO Comments (user_id, post_id, content) VALUES ($1,$2,$3) RETURNING *",
      [req.user.id, req.params.postId, req.body.content]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};

const getComments = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM Comments WHERE post_id = $1",
      [req.params.postId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};

module.exports = { addComment, getComments };