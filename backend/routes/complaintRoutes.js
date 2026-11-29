import { Router } from "express";
import { list, create, update, stats } from "../controllers/complaintController.js";
import { protect, allow } from "../middleware/auth.js";
const router = Router();
router.use(protect); router.get("/", list); router.post("/", allow("resident"), create);
router.get("/stats", allow("admin"), stats); router.patch("/:id", allow("admin"), update);
export default router;
