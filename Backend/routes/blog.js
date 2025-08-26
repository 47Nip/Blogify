import express from 'express';
import multer from 'multer';
import Blog from '../models/Blog.js';
import User from '../models/User.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + '-' + uniqueSuffix + '.' + file.originalname.split('.').pop());
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// ================= BLOG ROUTES ================== //

// Create a new blog post
router.post('/create-blog', authenticateToken, upload.single('image'), async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    const userId = req.user.id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    let parsedTags = [];
    if (tags) {
      parsedTags = typeof tags === 'string' ? tags.split(',').map(tag => tag.trim()) : tags;
    }

    const newBlog = new Blog({
      title,
      content,
      tags: parsedTags,
      author: userId,
      authorUsername: user.username,
      image: req.file ? req.file.path : null
    });

    await newBlog.save();

    res.status(201).json({
      message: 'Blog created successfully',
      blog: newBlog
    });

  } catch (error) {
    console.error('Error creating blog:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all blogs
router.get('/blogs', async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate('author', 'username email')
      .sort({ createdAt: -1 });

    res.json(blogs);
  } catch (error) {
    console.error('Error fetching blogs:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single blog by ID
router.get('/blogs/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id)
      .populate('author', 'username email');

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    res.json(blog);
  } catch (error) {
    console.error('Error fetching blog:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update a blog post
router.put('/blogs/:id', authenticateToken, upload.single('image'), async (req, res) => {
  try {
    const blogId = req.params.id;
    const { title, content, tags } = req.body;
    const userId = req.user.id;

    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    // Only author can update
    if (blog.author.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized to update this blog' });
    }

    let parsedTags = [];
    if (tags) {
      parsedTags = typeof tags === 'string' ? tags.split(',').map(tag => tag.trim()) : tags;
    }

    blog.title = title || blog.title;
    blog.content = content || blog.content;
    blog.tags = parsedTags.length > 0 ? parsedTags : blog.tags;

    if (req.file) {
      blog.image = req.file.path;
    }

    await blog.save();

    res.json({
      message: 'Blog updated successfully',
      blog
    });
  } catch (error) {
    console.error('Error updating blog:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete a blog post
router.delete('/blogs/:id', authenticateToken, async (req, res) => {
  try {
    const blogId = req.params.id;
    const userId = req.user.id;

    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    // Only author can delete
    if (blog.author.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized to delete this blog' });
    }

    await Blog.findByIdAndDelete(blogId);

    res.json({ message: 'Blog deleted successfully' });
  } catch (error) {
    console.error('Error deleting blog:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Like/Unlike a blog post
router.post('/blogs/:id/like', authenticateToken, async (req, res) => {
  try {
    const blogId = req.params.id;
    const userId = req.user.id;

    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    const isLiked = blog.likes.includes(userId);

    if (isLiked) {
      blog.likes = blog.likes.filter(id => id.toString() !== userId);
    } else {
      blog.likes.push(userId);
    }

    await blog.save();

    res.json({
      message: isLiked ? 'Blog unliked' : 'Blog liked',
      likes: blog.likes.length,
      isLiked: !isLiked
    });

  } catch (error) {
    console.error('Error liking blog:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add a comment to a blog post
router.post('/blogs/:id/comment', authenticateToken, async (req, res) => {
  try {
    const blogId = req.params.id;
    const userId = req.user.id;
    const { text } = req.body;

    if (!text || text.trim() === '') {
      return res.status(400).json({ message: 'Comment text is required' });
    }

    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const newComment = {
      user: userId,
      username: user.username,
      text: text.trim()
    };

    blog.comments.push(newComment);
    await blog.save();

    res.json({
      message: 'Comment added successfully',
      comment: newComment,
      commentsCount: blog.comments.length
    });

  } catch (error) {
    console.error('Error adding comment:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get comments for a blog post
router.get('/blogs/:id/comments', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).select('comments');

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    res.json({
      comments: blog.comments,
      commentsCount: blog.comments.length
    });
  } catch (error) {
    console.error('Error fetching comments:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
