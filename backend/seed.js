import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";
import Service from "./models/Service.js";
import Subscription from "./models/Subscription.js";
import Payment from "./models/Payment.js";
import { users, services } from "./data/seedData.js";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected for seeding");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();

    // Clear old data
    await User.deleteMany();
    await Service.deleteMany();
    await Subscription.deleteMany();
    await Payment.deleteMany();

    // Insert users and services
    const createdUsers = await User.insertMany(users);
    const createdServices = await Service.insertMany(services);

    // Example: create subscriptions
    const subs = [
      {
        userId: createdUsers[0]._id,
        serviceId: createdServices[1]._id,
        startDate: new Date(),
        endDate: new Date(new Date().setMonth(new Date().getMonth() + 1)),
        status: "active",
      },
      {
        userId: createdUsers[1]._id,
        serviceId: createdServices[0]._id,
        startDate: new Date(),
        endDate: new Date(new Date().setMonth(new Date().getMonth() + 1)),
        status: "active",
      },
    ];
    await Subscription.insertMany(subs);

    // Example: create payments
    const pays = [
      { userId: createdUsers[0]._id, amount: 19.99, status: "completed" },
      { userId: createdUsers[1]._id, amount: 9.99, status: "completed" },
    ];
    await Payment.insertMany(pays);

    console.log("✅ Seed data inserted successfully");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
