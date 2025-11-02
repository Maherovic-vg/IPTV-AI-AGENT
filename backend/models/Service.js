import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
  name: String,
  description: String,
  duration: Number, // months
  price: Number,
});

export default mongoose.model("Service", serviceSchema);
