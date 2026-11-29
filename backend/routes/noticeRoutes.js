import { Router } from "express";
import { list, create, remove } from "../controllers/noticeController.js";
import { protect, allow } from "../middleware/auth.js";
const router = Router();
router.use(protect); router.get("/", list); router.post("/", allow("admin"), create); router.delete("/:id", allow("admin"), remove);
export default router;
