import Admin from "../models/Admin.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

export const registerAdmin = async (req, res) => {
  const admin = await Admin.create(req.body);
  res.json({ token: generateToken(admin._id) });
};

export const loginAdmin = async (req, res) => {
  const admin = await Admin.findOne({ email: req.body.email });
  if (admin && await bcrypt.compare(req.body.password, admin.password)) {
    res.json({ token: generateToken(admin._id) });
  } else {
    res.status(401).json("Invalid credentials");
  }
};
