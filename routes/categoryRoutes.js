const express = require("express");
const router = express.Router();
const { createCategory, getCategories,updateCategory,deleteCategory} = require("../controllers/categoryController");

// Create a new category
router.post("/create", createCategory);

// Get all categories
router.get("/", getCategories);

// Update category by ID
router.put("/update/:id", updateCategory);

// Delete category by ID
router.delete("/delete/:id", deleteCategory);


module.exports = router;
