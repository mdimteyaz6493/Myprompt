import Category from "../models/Category.js";

export const addCategory = async (req, res) => {
  const category = await Category.create(req.body);
  res.json(category);
};

export const getCategories = async (req, res) => {
  res.json(await Category.find());
};

export const deleteCategory = async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.json("Deleted");
};
