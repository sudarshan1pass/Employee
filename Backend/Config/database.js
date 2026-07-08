const mongoose = require("mongoose");
const dns = require("node:dns");

const connectDB = async () => {
  try {
<<<<<<< HEAD
    const mongoUrl = process.env.MONGO_URL || process.env.MONGO_PUBLIC_URL;

    if (!mongoUrl) {
      throw new Error(
        "MONGO_URL or MONGO_PUBLIC_URL is not defined in Backend/.env"
      );
    }

    // Windows DNS fix for MongoDB Atlas
    const dnsServers = dns.getServers();
    const onlyLoopbackDns =
      dnsServers.length === 0 ||
      dnsServers.every(
        (server) => server === "127.0.0.1" || server === "::1"
      );

    if (onlyLoopbackDns) {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
    }

    await mongoose.connect(mongoUrl);


    console.log("MONGO_URI =", process.env.MONGO_URI);
    console.log("MONGO_URL =", process.env.MONGO_URL);

    await mongoose.connect(process.env.MONGO_URL);

    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("Database connection error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
