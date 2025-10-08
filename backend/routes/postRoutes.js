const express = require("express");
const jwt = require("jsonwebtoken");
const Post = require("../models/Post");

const router = express.Router();

// Middleware to verify token
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ msg: "No token" });
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ msg: "Invalid token" });
    req.userId = decoded.id;
    next();
  });
};

// Get all posts
router.get("/", async (req, res) => {
  const posts = await Post.find().populate("user", "username");
  res.json(posts);
});

// Create post
router.post("/", auth, async (req, res) => {
  const newPost = new Post({ text: req.body.text, user: req.userId });
  await newPost.save();
  res.json(newPost);
});

module.exports = router;
