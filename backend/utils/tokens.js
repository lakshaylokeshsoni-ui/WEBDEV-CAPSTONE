import jwt from "jsonwebtoken";
import crypto from "node:crypto";
export const hash = value => crypto.createHash("sha256").update(value).digest("hex");
export function makeTokens(user) {
  const accessToken = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_ACCESS_SECRET, { expiresIn: `${process.env.ACCESS_TOKEN_MINUTES || 15}m` });
  const refreshToken = jwt.sign({ id: user._id, type: "refresh" }, process.env.JWT_REFRESH_SECRET, { expiresIn: `${process.env.REFRESH_TOKEN_DAYS || 7}d` });
  return { accessToken, refreshToken };
}
