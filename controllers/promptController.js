import Prompt from "../models/Prompt.js";
import {cloudinary} from "../config/cloudinary.js";

// ➤ Add Prompt
export const addPrompt = async (req, res) => {
  const { title, category, description, promptText} = req.body;

    // 🔥 HARD CONVERSION
  const wallpaper = req.body.wallpaper === "true";

  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image uploaded" });
    }

    const prompt = new Prompt({
      title,
      category,
      description,
      promptText,
      wallpaper,
      image: req.file.path,      // Cloudinary URL
    });

    await prompt.save();
    res.status(201).json(prompt);
    console.log("Wallpaper value:", wallpaper, typeof wallpaper);

  } catch (err) {
    console.error("Add Prompt Error:", err);
    res.status(500).json({ error: "Prompt upload failed" });
  }
};

// ➤ Get All Prompts
export const getPrompts = async (req, res) => {
  try {
    const prompts = await Prompt.find().populate("category");
    res.json(prompts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch prompts" });
  }
};

// ➤ Get Single Prompt
export const getPromptById = async (req, res) => {
  try {
    const prompt = await Prompt.findById(req.params.id).populate("category");
    if (!prompt) return res.status(404).json({ error: "Prompt not found" });

    res.json(prompt);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch prompt" });
  }
};

// ➤ Update Prompt
export const updatePrompt = async (req, res) => {
  const { title, category, description, promptText,wallpaper  } = req.body;

  try {
    const prompt = await Prompt.findById(req.params.id);
    if (!prompt) return res.status(404).json({ error: "Prompt not found" });

    // 🔹 Replace image if uploaded
    if (req.file) {
      if (prompt.publicId) {
        await cloudinary.uploader.destroy(prompt.publicId);
      }
      prompt.image = req.file.path;
    
    }

    // 🔹 Update other fields
    prompt.title = title || prompt.title;
    prompt.category = category || prompt.category;
    prompt.description = description || prompt.description;
    prompt.promptText = promptText || prompt.promptText;

    // 👇 wallpaper update (important)
    if (req.body.wallpaper !== undefined) {
  prompt.wallpaper = req.body.wallpaper === "true";
}

    
    await prompt.save();
    res.json(prompt);
  } catch (err) {
    console.error("Update Prompt Error:", err);
    res.status(500).json({ error: "Prompt update failed" });
  }
};

// ➤ Delete Prompt
// ➤ Delete Prompt (DB only, no Cloudinary delete)
export const deletePrompt = async (req, res) => {
  try {
    const prompt = await Prompt.findById(req.params.id);
    if (!prompt) {
      return res.status(404).json({ error: "Prompt not found" });
    }

    await prompt.deleteOne(); // ✅ only DB delete

    res.json({ message: "Prompt deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Delete failed" });
  }
};

