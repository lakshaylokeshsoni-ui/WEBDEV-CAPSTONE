import { Router } from "express";
import { list, generate, markPaid } from "../controllers/dueController.js";
import { protect, allow } from "../middleware/auth.js";
const router = Router();
router.use(protect); router.get("/", list); router.post("/generate", allow("admin"), generate); router.patch("/:id/pay", allow("resident", "admin"), markPaid);
export default router;
