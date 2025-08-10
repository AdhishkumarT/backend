const express = require('express');
const router = express.Router();
const path = require('path');
const upload = require('../middleware/uploadPostImage');
const Post = require('../models/Post');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'my$uper$ecret@jobboard123!'; // Use .env in production

// Middleware to check authentication
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
}

// POST /api/posts - Create a new post (with optional image)
router.post('/posts', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const { content } = req.body;
    let image = undefined;
    if (req.file) {
      image = `/uploads/posts/${req.file.filename}`;
    }
    if (!content && !image) return res.status(400).json({ message: 'Content or image is required' });
    const post = new Post({ user: req.userId, content, image });
    await post.save();
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: 'Error creating post' });
  }
});
// Serve uploaded post images statically
router.use('/uploads/posts', express.static(path.join(__dirname, '../uploads/posts')));


// GET /api/posts - Get all posts (with user and comment info)
router.get('/posts', async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('user', 'name photo')
      .populate('comments.user', 'name photo');
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching posts' });
  }
});

// POST /api/posts/:id/like - Like or unlike a post
router.post('/posts/:id/like', authMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    const idx = post.likes.indexOf(req.userId);
    if (idx === -1) {
      post.likes.push(req.userId);
    } else {
      post.likes.splice(idx, 1);
    }
    await post.save();
    res.json({ likes: post.likes.length });
  } catch (error) {
    res.status(500).json({ message: 'Error liking post' });
  }
});

// POST /api/posts/:id/comment - Add a comment to a post
router.post('/posts/:id/comment', authMiddleware, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ message: 'Comment text required' });
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    post.comments.push({ user: req.userId, text });
    await post.save();
    await post.populate('comments.user', 'name photo');
    res.json(post.comments);
  } catch (error) {
    res.status(500).json({ message: 'Error adding comment' });
  }
});

module.exports = router;
