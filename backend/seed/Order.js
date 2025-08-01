const Order = require("../models/Order");
const User = require("../models/User");
const Product = require("../models/Product");
const Address = require("../models/Address");

exports.seedOrder = async () => {
  try {
    const existingUser = await User.findOne();
    const existingProducts = await Product.find().limit(3);
    const existingAddresses = await Address.find({ user: existingUser?._id });
    if (!existingUser || existingProducts.length === 0) {
      console.log("Order seeding skipped (missing user or products).");
      return;
    }
    const item = existingProducts.map((prod, idx) => ({
      product: prod._id,
      quantity: idx + 1,
    }));
    const total = existingProducts.reduce(
      (sum, prod, idx) => sum + prod.price * (idx + 1),
      0
    );
    const order = {
      user: existingUser._id,
      item,
      address: existingAddresses,
      status: "Pending",
      paymentMode: "CARD",
      total,
    };
    await Order.insertMany([order]);
    console.log("Order seeded successfully");
  } catch (error) {
    console.log(error);
  }
};
