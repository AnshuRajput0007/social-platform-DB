-- Get all posts with user info
SELECT p.*, u.username
FROM Posts p
JOIN Users u ON p.user_id = u.user_id;

-- Get comments for a post
SELECT c.*, u.username
FROM Comments c
JOIN Users u ON c.user_id = u.user_id
WHERE c.post_id = 1;

-- Count likes on a post
SELECT COUNT(*) AS like_count
FROM Likes
WHERE post_id = 1;

-- Get posts with like count
SELECT p.post_id, p.content, COUNT(l.like_id) AS likes
FROM Posts p
LEFT JOIN Likes l ON p.post_id = l.post_id
GROUP BY p.post_id;

-- Get all posts of a user
SELECT * FROM Posts WHERE user_id = 1;