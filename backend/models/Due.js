import mongoose from "mongoose";
const schema = new mongoose.Schema({
  resident: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  flat: { type: String, required: true },
  month: { type: String, required: true }, // YYYY-MM
  amount: { type: Number, required: true, min: 0 },
  status: { type: String, enum: ["Pending", "Paid"], default: "Pending" },
  paidAt: Date
}, { timestamps: true });
schema.index({ resident: 1, month: 1 }, { unique: true });
export default mongoose.model("Due", schema);
