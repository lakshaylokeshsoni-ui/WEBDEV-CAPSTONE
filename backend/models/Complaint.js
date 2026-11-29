import mongoose from "mongoose";
const schema = new mongoose.Schema({
  subject: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, enum: ["Plumbing", "Electrical", "Housekeeping", "Security", "Other"], default: "Other" },
  status: { type: String, enum: ["Pending", "In Progress", "Resolved"], default: "Pending" },
  resident: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  flat: { type: String, default: "" }
}, { timestamps: true });
export default mongoose.model("Complaint", schema);
