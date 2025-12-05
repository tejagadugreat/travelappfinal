import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    trip: { type: mongoose.Schema.Types.ObjectId, ref: "Trip", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    amount: { type: Number, required: true },
    category: {
      type: String,
      enum: ["transport", "food", "stay", "activity", "misc"],
      default: "misc",
    },
    currency: { type: String, default: "USD" },
    note: { type: String },
    spentAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Expense = mongoose.model("Expense", expenseSchema);
export default Expense;

