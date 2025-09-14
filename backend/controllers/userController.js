// backend/controllers/userController.js
import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import Post from "../models/Post.js";

// @desc    Get user profile
// @route   GET /api/users/:id
// @access  Private
const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");

  if (user) {
    res.json(user);
  } else {
    res.status(404);
    throw new Error("User not found");
  }
});

// @desc    Get user’s posts
// @route   GET /api/users/:id/posts
// @access  Private
const getUserPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find({ author: req.params.id }).sort({ createdAt: -1 });
  res.json(posts);
});

export { getUserProfile, getUserPosts };
