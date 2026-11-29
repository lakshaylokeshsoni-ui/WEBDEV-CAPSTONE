import Due from "../models/Due.js";
import User from "../models/User.js";
export async function list(req, res) {
  const filter = req.user.role === "resident" ? { resident: req.user._id } : {};
  if (req.query.month) filter.month = req.query.month;
  if (req.query.status) filter.status = req.query.status;
  res.json(await Due.find(filter).populate("resident", "name flat").sort({ month: -1 }));
}
export async function generate(req, res) {
  const { month, amount } = req.body;
  if (!/^\d{4}-\d{2}$/.test(month || "") || !(Number(amount) > 0)) return res.status(400).json({ message: "Valid month (YYYY-MM) and amount required" });
  const residents = await User.find({ role: "resident" });
  const docs = residents.map(u => ({ resident: u._id, flat: u.flat || "Unassigned", month, amount: Number(amount) }));
  let created = 0;
  for (const doc of docs) { try { await Due.create(doc); created++; } catch (e) { if (e.code !== 11000) throw e; } }
  res.status(201).json({ message: `Created ${created} dues`, created });
}
export async function markPaid(req, res) {
  const due = await Due.findById(req.params.id);
  if (!due) return res.status(404).json({ message: "Due not found" });
  if (req.user.role === "resident" && String(due.resident) !== String(req.user._id)) return res.status(403).json({ message: "Not your due" });
  due.status = "Paid"; due.paidAt = new Date(); await due.save(); res.json(due);
}
