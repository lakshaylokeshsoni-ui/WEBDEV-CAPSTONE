
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { hash, makeTokens } from "../utils/tokens.js";

const safe = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  flat: user.flat
});

// REGISTER - Public registration is ONLY for residents
export async function register(req, res) {
  try {
    const { name, email, password, flat } = req.body;

    if (!name || !email || !password || password.length < 8) {
      return res.status(400).json({
        message: "Name, email and password (8+ characters) are required"
      });
    }

    if (!flat?.trim()) {
      return res.status(400).json({
        message: "Flat number is required"
      });
    }

    const user = await User.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: await bcrypt.hash(password, 12),
      role: "resident",
      flat: flat.trim()
    });

    const tokens = makeTokens(user);

    user.refreshTokenHash = hash(tokens.refreshToken);
    await user.save();

    res.status(201).json({
      message: "Resident account created successfully",
      user: safe(user),
      ...tokens
    });

  } catch (e) {
    res.status(400).json({
      message: e.code === 11000
        ? "Email already registered"
        : e.message
    });
  }
}

// LOGIN - Resident, Guard and Admin
export async function login(req, res) {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const user = await User.findOne({ email })
      .select("+password +refreshTokenHash");

    if (
      !user ||
      !await bcrypt.compare(req.body.password || "", user.password)
    ) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const tokens = makeTokens(user);

    user.refreshTokenHash = hash(tokens.refreshToken);
    await user.save();

    res.json({
      message: "Login successful",
      user: safe(user),
      ...tokens
    });

  } catch (e) {
    res.status(500).json({
      message: "Login failed",
      error: e.message
    });
  }
}

// REFRESH ACCESS TOKEN
export async function refresh(req, res) {
  try {
    const refreshToken = req.body.refreshToken || "";

    const decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET
    );

    if (decoded.type !== "refresh") {
      throw new Error("Invalid token type");
    }

    const user = await User.findById(decoded.id)
      .select("+refreshTokenHash");

    if (
      !user ||
      user.refreshTokenHash !== hash(refreshToken)
    ) {
      return res.status(401).json({
        message: "Refresh token expired or already rotated"
      });
    }

    const tokens = makeTokens(user);

    user.refreshTokenHash = hash(tokens.refreshToken);
    await user.save();

    res.json(tokens);

  } catch {
    res.status(401).json({
      message: "Invalid refresh token"
    });
  }
}

// LOGOUT
export async function logout(req, res) {
  try {
    const user = await User.findById(req.user.id)
      .select("+refreshTokenHash");

    if (user) {
      user.refreshTokenHash = undefined;
      await user.save();
    }

    res.json({
      message: "Logged out successfully"
    });

  } catch (e) {
    res.status(500).json({
      message: "Logout failed"
    });
  }
}

// CURRENT USER
export async function me(req, res) {
  res.json({
    user: safe(req.user)
  });
}



export async function createGuard(req, res) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password || password.length < 8) {
      return res.status(400).json({
        message: "Name, email and password (8+ characters) are required"
      });
    }

    const existing = await User.findOne({
      email: email.trim().toLowerCase()
    });

    if (existing) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    const guard = await User.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: await bcrypt.hash(password, 12),
      role: "guard",
      flat: ""
    });

    res.status(201).json({
      message: "Guard account created successfully",
      user: safe(guard)
    });

  } catch (error) {
    res.status(500).json({
      message: "Could not create guard account"
    });
  }
}
