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
// GET LOGGED-IN USER'S BLOGS
// ===============================
router.get("/", authMiddleware, async (req, res) => {
  try {
    const blogs = await Blog.find({
      authorId: req.user.id
    }).sort({ createdAt: -1 });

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


// ===============================
// GET SINGLE BLOG
// ===============================
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found"
      });
    }

    res.status(200).json({
      blog: blog
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error"
    });
  }
});


// ===============================
// UPDATE BLOG
// ===============================
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { title, content } = req.body;

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found"
      });
    }

    // Only the author can update the blog
    if (blog.authorId.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You are not allowed to update this blog"
      });
    }

    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content are required"
      });
    }

    blog.title = title;
    blog.content = content;

    await blog.save();

    res.status(200).json({
      message: "Blog updated successfully",
      blog: blog
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error"
    });
  }
});


// ===============================
// DELETE BLOG
// ===============================
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found"
      });
    }

    // Only the author can delete the blog
    if (blog.authorId.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You are not allowed to delete this blog"
      });
    }

    await Blog.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Blog deleted successfully"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error"
    });
  }
});


module.exports = router;