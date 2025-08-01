const express = require("express");
const router = express.Router();
const {
  createProduct,
  getProducts,
  getProductsByCategoryAndSubcategory,
  getProductById,
  deleteProduct,
  updateProduct
} = require("../controllers/productController");

// Create a product
router.post("/create", createProduct);

// Get all products
router.get("/", getProducts);

// Get products by categoryId
router.get("/:categoryId/:subcategory", getProductsByCategoryAndSubcategory);

// Delete product
router.delete("/delete/:id", deleteProduct);

// New route for single product
router.get("/:id", getProductById);

// Update product
router.put("/update/:id", updateProduct);

module.exports = router;
