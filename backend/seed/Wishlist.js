const Wishlist = require("../models/Wishlist");
const User = require("../models/User");
const Product = require("../models/Product");

exports.seedWishlist = async () => {
  try {
    const existingUser = await User.findOne();
    const existingProducts = await Product.find().limit(5);
    if (!existingUser || existingProducts.length === 0) {
      console.log("Wishlist seeding skipped (missing user or products).");
      return;
    }
    const wishlistItem = existingProducts.map((prod) => ({
      user: existingUser._id,
      product: prod._id,
      note: "Added to favorites!",
    }));
    await Wishlist.insertMany(wishlistItem);
    console.log("Wishlist seeded successfully");
  } catch (error) {
    console.log(error);
  }
};
