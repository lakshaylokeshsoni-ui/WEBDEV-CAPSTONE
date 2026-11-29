import { Router } from "express";
import { create, list, verify } from "../controllers/visitorController.js";
import { protect, allow } from "../middleware/auth.js";
const router = Router();
router.use(protect); router.get("/", list); router.post("/", allow("resident"), create); router.post("/verify", allow("guard"), verify);
export default router;
