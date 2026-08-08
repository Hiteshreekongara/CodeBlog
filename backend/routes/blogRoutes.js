const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Temporary blog storage
// Database will be added in Module 3
const blogs = [];


// ===============================
// CREATE BLOG
// ===============================

router.post("/", authMiddleware, (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        const newBlog = {
            id: blogs.length + 1,
            title: title,
            content: content,
            authorId: req.user.id,
            authorEmail: req.user.email,
            createdAt: new Date()
        };

        blogs.push(newBlog);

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

router.get("/", authMiddleware, (req, res) => {
    try {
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