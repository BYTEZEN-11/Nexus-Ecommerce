const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Demo credentials are NOT seeded by default. They are only inserted when
// SEED_DEMO_USERS=true is set in the environment. This avoids shipping known
// passwords in production deployments.
const shouldSeedDemoUsers = process.env.SEED_DEMO_USERS === 'true';

const DEMO_USER_EMAIL = process.env.DEMO_USER_EMAIL || 'demo-user@example.com';
const DEMO_USER_PASSWORD = process.env.DEMO_USER_PASSWORD || 'ChangeMe!Demo@2026';

const users = shouldSeedDemoUsers ? [
  {
    name: "Demo User",
    email: DEMO_USER_EMAIL,
    password: bcrypt.hashSync(DEMO_USER_PASSWORD, 10),
    isVerified: true,
    isAdmin: false,
  },
] : [];

exports.seedUser = async () => {
  try {
    if (users.length === 0) {
      console.log("User seeding skipped (SEED_DEMO_USERS not 'true').");
      return;
    }
    await User.insertMany(users);
    console.log(`User seeded successfully (${users.length}). Login: ${DEMO_USER_EMAIL}`);
  } catch (error) {
    console.log(error);
  }
};
