const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const { addComment, getComments } = require("../controllers/commentController");

// Add comment
router.post("/:postId", auth, addComment);

// Get comments
router.get("/:postId", getComments);

module.exports = router;