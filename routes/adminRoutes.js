import express from "express";
import { registerAdmin, loginAdmin } from "../controllers/adminController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * @route   POST /api/admin/register
 * @desc    Admin registration
 * @access  Public (use once, then disable in production)
 */
router.post("/register", registerAdmin);

/**
 * @route   POST /api/admin/login
 * @desc    Admin login
 * @access  Public
 */
router.post("/login", loginAdmin);

/**
 * @route   GET /api/admin/profile
 * @desc    Get admin profile (token test)
 * @access  Private
 */
router.get("/profile", protect, (req, res) => {
  res.json({
    message: "Admin authenticated",
    adminId: req.admin,
  });
});

export default router;
