import mongoose from "mongoose";
const schema = new mongoose.Schema({
  resident: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  visitorName: { type: String, required: true },
  purpose: { type: String, default: "Personal visit" },
  codeHash: { type: String, required: true, select: false },
  expiresAt: { type: Date, required: true },
  usedAt: Date,
  verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });
export default mongoose.model("VisitorPass", schema);
