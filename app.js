const express = require("express");
const app = express();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const db = require("./config/db");


app.use(cors({
  origin: "http://localhost:3000", // Frontend ka URL
  credentials: true,              // Cookie allow karne ke liye
}));

//  Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/images", express.static("public/images"));

//  Routes
const cartRoute = require("./routes/cartRoutes");
const userRoutes = require("./routes/userRoute");
const categoryRoutes = require("./routes/categoryRoutes");
const productRoutes = require("./routes/productRoutes");

//  Mounting Routes
app.use("/cart", cartRoute);
app.use("/user", userRoutes);
app.use("/categories", categoryRoutes);
app.use("/products", productRoutes);

// Server Start
app.listen(2000, () => {
  console.log("Server connected on port 2000");
});
