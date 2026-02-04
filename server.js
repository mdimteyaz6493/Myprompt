import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

import adminRoutes from "./routes/adminRoutes.js";
import promptRoutes from "./routes/promptRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";

dotenv.config();
connectDB();

const app = express();

// 🔥 MIDDLEWARES (IMPORTANT)
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174","https://ikprompts.netlify.app","https://ikpromptsadmin.netlify.app"],
  credentials: true,
}));

app.use(express.json());

// 🔹 ROUTES
app.use("/api/admin", adminRoutes);
app.use("/api/prompts", promptRoutes);
app.use("/api/categories", categoryRoutes);

// 🔹 TEST ROUTE (Debug)
app.get("/", (req, res) => {
  res.send("API is running...");
});

// 🔹 PORT
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
