import crypto from "node:crypto";
import VisitorPass from "../models/VisitorPass.js";
import { hash } from "../utils/tokens.js";
export async function create(req, res) {
  const { visitorName, purpose, validityHours = 4 } = req.body;
  if (!visitorName) return res.status(400).json({ message: "Visitor name is required" });
  const hours = Math.min(Math.max(Number(validityHours) || 4, 1), 24);
  const code = crypto.randomBytes(4).toString("hex").toUpperCase();
  const pass = await VisitorPass.create({ resident: req.user._id, visitorName, purpose, codeHash: hash(code), expiresAt: new Date(Date.now() + hours * 3600000) });
  res.status(201).json({ pass: { id: pass._id, visitorName, purpose, expiresAt: pass.expiresAt }, code });
}
export async function list(req, res) {
  const filter = req.user.role === "resident" ? { resident: req.user._id } : {};
  res.json(await VisitorPass.find(filter).populate("resident", "name flat").sort({ createdAt: -1 }));
}
export async function verify(req, res) {
  const code = String(req.body.code || "").trim().toUpperCase();
  if (!code) return res.status(400).json({ message: "Enter visitor code" });
  const pass = await VisitorPass.findOne({ codeHash: hash(code), usedAt: null, expiresAt: { $gt: new Date() } }).populate("resident", "name flat");
  if (!pass) return res.status(404).json({ valid: false, message: "Invalid, expired, or already-used pass" });
  // Atomic conditional update prevents two guards consuming the same pass simultaneously.
  const consumed = await VisitorPass.findOneAndUpdate({ _id: pass._id, usedAt: null, expiresAt: { $gt: new Date() } }, { usedAt: new Date(), verifiedBy: req.user._id }, { new: true });
  if (!consumed) return res.status(409).json({ valid: false, message: "Pass has already been used" });
  res.json({ valid: true, message: "Entry verified — pass consumed", visitorName: pass.visitorName, resident: pass.resident?.name, flat: pass.resident?.flat });
}
