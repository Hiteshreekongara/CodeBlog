const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const Blog = require("../models/Blog");

const router = express.Router();

// ===============================
// CREATE BLOG
// ===============================

router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content are required"
      });
    }

    const newBlog = await Blog.create({
      title,
      content,
      authorId: req.user.id,
      authorEmail: req.user.email
    });

    res.status(201).json({
      message: "Blog created successfully",
      blog: newBlog
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error"
    });
  }
});

// ===============================
// GET ALL BLOGS
// ===============================

router.get("/", authMiddleware, async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });

    res.status(200).json({
      blogs: blogs
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error"
    });
  }
});

module.exports = router;