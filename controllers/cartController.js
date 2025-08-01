const mongoose = require("mongoose");
const Cart = require("../models/cartModel");

  //  Add to Cart
const addToCart = async (req, res) => {
  try {
    console.log("REQ BODY:", req.body);

    let { userId, productId, quantity, size } = req.body;

    //  Validation
    if (!userId || !productId || !quantity || !size) {
      console.log("Missing fields");
      return res.status(400).json({ error: "All fields are required" });
    }

    //  Ensure quantity is a number
    quantity = parseInt(quantity);
    if (isNaN(quantity) || quantity <= 0) {
      return res.status(400).json({ error: "Quantity must be a positive number" });
    }

    //  Convert IDs to ObjectId
    const userObjectId = new mongoose.Types.ObjectId(userId);
    const productObjectId = new mongoose.Types.ObjectId(productId);

    // Check if cart exists
    let cart = await Cart.findOne({ userId: userObjectId });

    if (!cart) {
      // Create new cart if not exists
      const newCart = await Cart.create({
        userId: userObjectId,
        items: [{ product: productObjectId, quantity, size }],
      });
      return res.status(201).json(newCart);
    }

    //  Check if item already exists with same size
    const existingItem = cart.items.find(
      (item) =>
        item.product.toString() === productId &&
        item.size === size
    );

    if (existingItem) {
      //  Increase quantity
      existingItem.quantity += quantity;
    } else {
      //  Add new item
      cart.items.push({ product: productObjectId, quantity, size });
    }

    const savedCart = await cart.save();
    return res.status(200).json(savedCart);

  } catch (err) {
    console.error("ADD TO CART ERROR:", err.message);
    return res.status(500).json({ error: "Error", details: err.message });
  }
};

// Get Cart by userId
const getCart = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    const cart = await Cart.findOne({ userId }).populate("items.product");

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    res.status(200).json(cart);
  } catch (err) {
    console.error("GET CART ERROR:", err.message);
    res.status(500).json({ error: "Error", details: err.message });
  }
};

//  Delete item from cart
const deleteCartItem = async (req, res) => {
  try {
    const { userId, productId, size } = req.body;

    if (!userId || !productId || !size) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }

    cart.items = cart.items.filter(
      (item) =>
        item.product.toString() !== productId ||
        item.size !== size
    );

    const updatedCart = await cart.save();
    res.status(200).json(updatedCart);

  } catch (err) {
    console.error("DELETE CART ITEM ERROR:", err.message);
    res.status(500).json({ error: "Error", details: err.message });
  }
};

module.exports = {
  addToCart,
  getCart,
  deleteCartItem
};
