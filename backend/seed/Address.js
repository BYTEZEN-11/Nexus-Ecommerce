const Address = require("../models/Address");
const User = require("../models/User");

// Address seeds are only inserted when a matching demo user already exists in the
// database. This keeps the seeder idempotent across production deployments.
const seedAddressesForFirstUser = async () => {
  const existingUser = await User.findOne();
  if (!existingUser) {
    console.log("Address seeding skipped (no users found).");
    return;
  }
  const addresses = [
    {
      user: existingUser._id,
      street: "Main 11th Street",
      city: "New York",
      state: "NY",
      phoneNumber: "9876543210",
      postalCode: "10001",
      country: "United States",
      type: "Home",
    },
    {
      user: existingUser._id,
      street: "Main 18th Street",
      city: "Noida",
      state: "Uttar Pradesh",
      phoneNumber: "9876543211",
      postalCode: "201301",
      country: "India",
      type: "Work",
    },
  ];
  await Address.insertMany(addresses);
};

exports.seedAddress = async () => {
  try {
    await seedAddressesForFirstUser();
    console.log("Address seeded successfully");
  } catch (error) {
    console.log(error);
  }
};
