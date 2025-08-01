const mongoose = require("mongoose");
const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  image: String,
  description: String,
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true
  },
  subcategory: String,

  quantity: {
    type: Number,
    default: 1
  },
  size: {
    type: [String], // e.g., ["S", "M", "L", "XL"]
    default: []
  }
});
 module.exports = mongoose.model("Product", productSchema);

