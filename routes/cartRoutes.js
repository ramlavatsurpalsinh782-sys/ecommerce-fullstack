const express = require("express");
const router = express.Router();

// Import cart controller functions
const {
  addToCart,
  getCart,
  deleteCartItem
} = require("../controllers/cartController");

// Add item to cart
router.post("/add", addToCart);

// Get cart by userId
router.get("/:userId", getCart);

// Remove item from cart (by userId + productId + size)
router.post("/delete", deleteCartItem);

module.exports = router;
