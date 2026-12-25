import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    catigory: { type: String, default: "" },
    date: { type: String, default: "" },
  },
  { timestamps: true },
);

export default mongoose.model("Expense", expenseSchema);