import mongoose, { mongo, Schema } from "mongoose";

const carSchema = new mongoose.Schema({
  company: {
    type: String,
    required: true,
  },
  model: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  year: {
    type: Number,
    required: true,
  },
});
const Car = mongoose.model("Car", carSchema);
export default Car;
