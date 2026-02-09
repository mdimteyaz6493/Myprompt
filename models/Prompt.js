import mongoose from "mongoose";

const promptSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    promptText: String,
    image: String,

    // 👇 NEW FIELD
    wallpaper: {
      type: Boolean,
      default: false, // by default normal prompt
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Prompt", promptSchema);
