import { Router } from "express";
import {
  addPrompt,
  updatePrompt,
  deletePrompt,
  getPrompts,
  getPromptById,
} from "../controllers/promptController.js";

import { protect } from "../middleware/authMiddleware.js"; // Admin auth
import multer from "multer";
import { storage } from "../config/cloudinary.js"; // Cloudinary storage

const upload = multer({ storage });
const router = Router();

// 🔹 Add new prompt
router.post("/upload", protect, upload.single("image"), addPrompt);

// 🔹 Update prompt by ID
router.put("/:id", protect, upload.single("image"), updatePrompt);

// 🔹 Delete prompt by ID
router.delete("/delete/:id", protect, deletePrompt);

// 🔹 Get all prompts
router.get("/", getPrompts);

// 🔹 Get single prompt by ID (least specific, keep LAST)
router.get("/:id", getPromptById);

export default router;
