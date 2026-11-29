import Notice from "../models/Notice.js";
export async function list(_req, res) { res.json(await Notice.find().populate("createdBy", "name").sort({ createdAt: -1 })); }
export async function create(req, res) {
  const notice = await Notice.create({ ...req.body, createdBy: req.user._id });
  res.status(201).json(notice);
}
export async function remove(req, res) {
  const item = await Notice.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: "Notice not found" });
  res.json({ message: "Notice deleted" });
}
