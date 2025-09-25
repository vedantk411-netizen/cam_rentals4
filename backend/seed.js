const mongoose = require("mongoose");
const User = require("../src/models/User"); // adjust path if needed

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/camera_rent", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected...");
  } catch (error) {
    console.error("Error connecting to DB:", error);
    process.exit(1);
  }
};

const seedUsers = async () => {
  try {
    await connectDB();

    // Clear existing users (optional)
    await User.deleteMany();
    console.log("Old users removed");

    // Dummy users
    const users = [
      {
        username: "adminUser",
        email: "admin@example.com",
        password: "admin123", // will be hashed automatically
        role: "admin",
      },
      {
        username: "photoGuy",
        email: "photographer@example.com",
        password: "photo123",
        role: "photographer",
      },
      {
        username: "normalUser",
        email: "user@example.com",
        password: "user123",
        role: "user",
      },
    ];

    // Insert into DB
    await User.insertMany(users);
    console.log("Dummy users inserted!");

    process.exit();
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seedUsers();
