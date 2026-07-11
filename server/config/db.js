const mongoose = require("mongoose");

const connectDB = async () => {
  console.log("➡️ connectDB() started");
  console.log("MONGO_URI exists:", process.env.MONGO_URI ? "YES" : "NO");

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed");
    console.error(error);
  }
};

module.exports = connectDB;