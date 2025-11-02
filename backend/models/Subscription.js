import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  serviceId: { type: mongoose.Schema.Types.ObjectId, ref: "Service" },
  startDate: { type: Date, default: Date.now },
  endDate: Date,
  status: { type: String, enum: ["active", "expired"], default: "active" },
});

export default mongoose.model("Subscription", subscriptionSchema);
