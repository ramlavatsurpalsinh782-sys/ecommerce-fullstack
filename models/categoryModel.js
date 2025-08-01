const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  subcategories: [String]  // e.g., ["Shirt", "T-Shirt", "Jeans"]
});

module.exports = mongoose.model("Category", categorySchema);
