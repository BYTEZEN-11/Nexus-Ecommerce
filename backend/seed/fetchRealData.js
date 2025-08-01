require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('../models/Category');
const Brand = require('../models/Brand');
const Product = require('../models/Product');
const User = require('../models/User');
const Address = require('../models/Address');
const Wishlist = require('../models/Wishlist');
const Cart = require('../models/Cart');
const Review = require('../models/Review');
const Order = require('../models/Order');
const { connectToDB } = require('../database/db');

const bcrypt = require('bcryptjs');

// Demo accounts are created ONLY when this flag is enabled. They are not seeded
// by default — production deployments should leave this off. To seed them once
// for local exploration run: `SEED_DEMO_USERS=true node seed/fetchRealData.js`.
const shouldSeedDemoUsers = process.env.SEED_DEMO_USERS === 'true';

// Override these via env vars if you want to change the demo credentials locally.
// Defaults are intentionally non-obvious and are only inserted when SEED_DEMO_USERS=true.
const DEMO_USER_EMAIL = process.env.DEMO_USER_EMAIL || 'demo-user@example.com';
const DEMO_USER_PASSWORD = process.env.DEMO_USER_PASSWORD || 'ChangeMe!Demo@2026';
const ADMIN_USER_EMAIL = process.env.ADMIN_USER_EMAIL || 'admin-user@example.com';
const ADMIN_USER_PASSWORD = process.env.ADMIN_USER_PASSWORD || 'ChangeMe!Admin@2026';

const demoUsers = shouldSeedDemoUsers ? [
  {
    name: "Demo User",
    email: DEMO_USER_EMAIL,
    password: bcrypt.hashSync(DEMO_USER_PASSWORD, 10),
    isVerified: true,
    isAdmin: false,
  },
  {
    name: "Admin User",
    email: ADMIN_USER_EMAIL,
    password: bcrypt.hashSync(ADMIN_USER_PASSWORD, 10),
    isVerified: true,
    isAdmin: true,
  },
] : [];

const demoAddresses = shouldSeedDemoUsers ? [
  {
    street: "Main 11th Street",
    city: "New York",
    state: "NY",
    phoneNumber: "9876543210",
    postalCode: "10001",
    country: "United States",
    type: "Home",
  },
] : [];

async function fetchAndSeedRealData() {
  try {
    await connectToDB();
    console.log("Connected to MongoDB for fetching and seeding real data...");

    // 1. Fetch live data from DummyJSON API
    console.log("Fetching live products from DummyJSON API...");
    const res = await fetch("https://dummyjson.com/products?limit=0");
    const json = await res.json();
    const liveProducts = json.products || [];
    console.log(`Fetched ${liveProducts.length} real products from API.`);

    if (liveProducts.length === 0) {
      throw new Error("No products fetched from DummyJSON API.");
    }

    // 2. Clear old data
    console.log("Clearing existing collections...");
    await Promise.all([
      Category.deleteMany({}),
      Brand.deleteMany({}),
      Product.deleteMany({}),
      User.deleteMany({}),
      Address.deleteMany({}),
      Wishlist.deleteMany({}),
      Cart.deleteMany({}),
      Review.deleteMany({}),
      Order.deleteMany({}),
    ]);

    // 3. Extract unique categories and brands
    const categoryNames = [...new Set(liveProducts.map((p) => p.category).filter(Boolean))];
    const brandNames = [
      ...new Set(
        liveProducts
          .map((p) => (p.brand ? p.brand.trim() : p.category))
          .filter(Boolean)
      ),
    ];

    console.log(`Creating ${categoryNames.length} categories...`);
    const categoryDocs = await Category.insertMany(
      categoryNames.map((name) => ({ name }))
    );
    const categoryMap = new Map(categoryDocs.map((doc) => [doc.name, doc._id]));

    console.log(`Creating ${brandNames.length} brands...`);
    const brandDocs = await Brand.insertMany(
      brandNames.map((name) => ({ name }))
    );
    const brandMap = new Map(brandDocs.map((doc) => [doc.name, doc._id]));

    // 4. Map and insert products
    console.log("Mapping and inserting real products with working images...");
    const productDocs = liveProducts.map((p) => {
      const brandName = p.brand ? p.brand.trim() : p.category;
      const brandId = brandMap.get(brandName) || brandDocs[0]._id;
      const categoryId = categoryMap.get(p.category) || categoryDocs[0]._id;

      return {
        title: p.title,
        description: p.description,
        price: p.price,
        discountPercentage: p.discountPercentage || 0,
        category: categoryId,
        brand: brandId,
        stockQuantity: p.stock && p.stock > 0 ? p.stock : 25,
        thumbnail: p.thumbnail,
        images: Array.isArray(p.images) && p.images.length > 0 ? p.images : [p.thumbnail],
        isDeleted: false,
      };
    });

    const insertedProducts = await Product.insertMany(productDocs);
    console.log(`Successfully inserted ${insertedProducts.length} products with valid images!`);

    // 5. Seed Users & Addresses (only when explicitly enabled)
    if (demoUsers.length > 0) {
      console.log("Seeding demo users & addresses (SEED_DEMO_USERS=true)...");
      const insertedUsers = await User.insertMany(demoUsers);
      const demoUserId = insertedUsers[0]._id;

      const addressesWithUser = demoAddresses.map((a) => ({ ...a, user: demoUserId }));
      const insertedAddresses = await Address.insertMany(addressesWithUser);

      // 6. Seed sample Wishlist and Cart for demo user
      if (insertedProducts.length >= 5) {
        console.log("Seeding sample wishlist & cart items for demo user...");
        const sampleWishlist = insertedProducts.slice(0, 5).map((prod) => ({
          user: demoUserId,
          product: prod._id,
          note: "Added to favorites!",
        }));
        await Wishlist.insertMany(sampleWishlist);

        const sampleCart = insertedProducts.slice(2, 4).map((prod, idx) => ({
          user: demoUserId,
          product: prod._id,
          quantity: idx + 1,
        }));
        await Cart.insertMany(sampleCart);

        console.log("Seeding sample orders...");
        const sampleOrders = [
          {
            user: demoUserId,
            item: [
              { product: insertedProducts[0]._id, quantity: 1 },
              { product: insertedProducts[1]._id, quantity: 2 },
            ],
            address: insertedAddresses,
            status: "Pending",
            paymentMode: "CARD",
            total: insertedProducts[0].price + insertedProducts[1].price * 2,
          },
          {
            user: demoUserId,
            item: [{ product: insertedProducts[3]._id, quantity: 1 }],
            address: insertedAddresses,
            status: "Dispatched",
            paymentMode: "COD",
            total: insertedProducts[3].price,
          },
        ];
        await Order.insertMany(sampleOrders);
      }

      console.log(`Demo user created with email: ${DEMO_USER_EMAIL}`);
      console.log(`Admin user created with email: ${ADMIN_USER_EMAIL}`);
      console.log('NOTE: passwords are set from DEMO_USER_PASSWORD / ADMIN_USER_PASSWORD env vars.');
    } else {
      console.log('Skipping demo user seeding (SEED_DEMO_USERS not "true").');
    }

    console.log("Real data successfully fetched and seeded into database!");
    process.exit(0);
  } catch (error) {
    console.error("Error during real data fetch & seed:", error);
    process.exit(1);
  }
}

fetchAndSeedRealData();
