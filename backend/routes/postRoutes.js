const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  createPost,
  getPosts,
  likePost
} = require("../controllers/postController");

// Create a post (protected)
router.post("/", auth, createPost);

// Get all posts
router.get("/", getPosts);

// Like a post (protected)
router.post("/like/:id", auth, likePost);

module.exports = router;