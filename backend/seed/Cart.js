const Cart = require("../models/Cart");
const User = require("../models/User");
const Product = require("../models/Product");

// Only seeds cart items if both a user and at least one product exist
exports.seedCart = async () => {
  try {
    const existingUser = await User.findOne();
    const existingProducts = await Product.find().limit(3);
    if (!existingUser || existingProducts.length === 0) {
      console.log("Cart seeding skipped (missing user or products).");
      return;
    }
    const cartItems = existingProducts.map((prod, idx) => ({
      user: existingUser._id,
      product: prod._id,
      quantity: idx + 1,
    }));
    await Cart.insertMany(cartItems);
    console.log("Cart seeded successfully");
  } catch (error) {
    console.log(error);
  }
};
