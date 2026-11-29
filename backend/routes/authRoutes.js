
import { Router } from "express";

import {
  register,
  login,
  refresh,
  logout,
  me,
  createGuard
} from "../controllers/authController.js";

import {
  protect,
  allow
} from "../middleware/auth.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/refresh", refresh);

router.post("/logout", protect, logout);
router.get("/me", protect, me);

// Only Admin can create Guard accounts
router.post("/create-guard", protect, allow("admin"), createGuard);

export default router;
