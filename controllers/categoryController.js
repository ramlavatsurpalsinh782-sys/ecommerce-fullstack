const categoryModel = require("../models/categoryModel");

//  Create category
const createCategory = async (req, res) => {
  try {
    const category = await categoryModel.create(req.body);
    res.json(category);
  } catch (err) {
    res.status(400).json({ error: "Failed to create category", details: err });
  }
};

//  Get all categories
const getCategories = async (req, res) => {
  try {
    const categories = await categoryModel.find();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: "Failed to get categories", details: err });
  }
};

//  Update category
const updateCategory = async (req, res) => {
  try {
    const category = await categoryModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(category);
  } catch (err) {
    res.status(400).json({ error: "Failed to update category", details: err });
  }
};

//  Delete category
const deleteCategory = async (req, res) => {
  try {
    await categoryModel.findByIdAndDelete(req.params.id);
    res.json({ message: "Category deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete category", details: err });
  }
};

module.exports = {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
};
