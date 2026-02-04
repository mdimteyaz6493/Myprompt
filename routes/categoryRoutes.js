import express from "express";
import {
  addCategory,
  getCategories,
  deleteCategory,
} from "../controllers/categoryController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * @route   POST /api/categories
 * @desc    Add new category
 * @access  Private (Admin only)
 */
router.post("/", protect, addCategory);

/**
 * @route   GET /api/categories
 * @desc    Get all categories
 * @access  Private (Admin)
 */
router.get("/", protect, getCategories);

/**
 * @route   DELETE /api/categories/:id
 * @desc    Delete category
 * @access  Private (Admin)
 */
router.delete("/:id", protect, deleteCategory);

export default router;
