// backend/routes/userRoutes.js
import express from "express";
import {
  getUserProfile,
  getUserPosts,
} from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @route   GET /api/users/:id
router.get("/:id", protect, getUserProfile);

// @route   GET /api/users/:id/posts
router.get("/:id/posts", protect, getUserPosts);

export default router;
