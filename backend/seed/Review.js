const Review = require("../models/Review");
const User = require("../models/User");
const Product = require("../models/Product");

// Sample review bodies — kept neutral, not tied to any user account
const SAMPLE_COMMENTS = [
  "Exceeded my expectations. Highly recommended.",
  "Decent product, good value for the price.",
  "Quality could be better, but it works.",
  "Solid choice — would buy again.",
  "Not what I expected, returning it.",
];

exports.seedReview = async () => {
  try {
    const users = await User.find().limit(2);
    const products = await Product.find().limit(10);
    if (users.length === 0 || products.length === 0) {
      console.log("Review seeding skipped (missing users or products).");
      return;
    }
    const reviews = [];
    products.forEach((prod, idx) => {
      const reviewer = users[idx % users.length];
      reviews.push({
        user: reviewer._id,
        product: prod._id,
        rating: ((idx % 5) + 1),
        comment: SAMPLE_COMMENTS[idx % SAMPLE_COMMENTS.length],
      });
    });
    await Review.insertMany(reviews);
    console.log("Review seeded successfully");
  } catch (error) {
    console.log(error);
  }
};
