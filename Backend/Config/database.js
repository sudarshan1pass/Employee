const mongoose = require("mongoose");
const dns = require("node:dns");

const getMongoUrl = () => {
  const mongoUrl = process.env.MONGO_URL || process.env.MONGO_PUBLIC_URL;

  if (!mongoUrl) {
    throw new Error("MONGO_URL or MONGO_PUBLIC_URL is not defined in Backend/.env");
  }

  try {
    new URL(mongoUrl);
  } catch {
    throw new Error("MongoDB connection string is not a valid URL");
  }

  return mongoUrl;
};

const connectDB = async () => {
  try {
    const mongoUrl = getMongoUrl();

    if (mongoUrl.startsWith("mongodb+srv://")) {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
    }

    await mongoose.connect(mongoUrl);

    console.log("MongoDB connected");
  } catch (error) {
    console.error("Database connection error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
