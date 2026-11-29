import Complaint from "../models/Complaint.js";
export async function list(req, res) {
  const filter = req.user.role === "resident" ? { resident: req.user._id } : {};
  res.json(await Complaint.find(filter).populate("resident", "name flat").sort({ createdAt: -1 }));
}
export async function create(req, res) {
  const { subject, description, category } = req.body;
  if (!subject || !description) return res.status(400).json({ message: "Subject and description are required" });
  res.status(201).json(await Complaint.create({ subject, description, category, resident: req.user._id, flat: req.user.flat }));
}
export async function update(req, res) {
  const item = await Complaint.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
  if (!item) return res.status(404).json({ message: "Complaint not found" });
  res.json(item);
}
export async function stats(_req, res) {
  const data = await Complaint.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]);
  res.json({ stats: data, total: data.reduce((sum, x) => sum + x.count, 0) });
}
