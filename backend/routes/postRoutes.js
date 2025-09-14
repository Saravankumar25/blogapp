// backend/routes/postRoutes.js
import express from "express";
import {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
} from "../controllers/postController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// @route   POST /api/posts
router.post("/", protect, createPost);

// @route   GET /api/posts?page=&limit=
router.get("/", getPosts);

// @route   GET /api/posts/:id
router.get("/:id", getPostById);

// @route   PUT /api/posts/:id
router.put("/:id", protect, updatePost);

// @route   DELETE /api/posts/:id
router.delete("/:id", protect, deletePost);

export default router;
