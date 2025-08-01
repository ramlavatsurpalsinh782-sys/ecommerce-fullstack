const productModel = require("../models/productModel");
const categoryModel = require("../models/categoryModel");


const createProduct = async (req, res) => {
  try {
    const newProduct = await productModel.create(req.body); 
    res.status(201).json(newProduct);
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({ error: "Failed to create product", details: error.message });
  }
};



//  Get all products (with category populated)
const getProducts = async (req, res) => {
  try {
    const products = await productModel.find().populate("categoryId");
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ error: "Failed to get products", details: err });
  }
};

const getProductsByCategoryAndSubcategory = async (req, res) => {
  try {
    const { categoryId, subcategory } = req.params;
    const products = await productModel.find({ categoryId, subcategory }).populate("categoryId");
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ error: "Failed to get filtered products", details: err });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await productModel.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
};




//  Delete product by ID
const deleteProduct = async (req, res) => {
  try {
    await productModel.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete product", details: err });
  }
};

//  Update product
const updateProduct = async (req, res) => {
  try {
    const updated = await productModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to update product", details: err });
    console.log(err)
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductsByCategoryAndSubcategory,
  getProductById,
  deleteProduct,
  updateProduct
};
