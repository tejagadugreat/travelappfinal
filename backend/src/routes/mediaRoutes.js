import express from "express";
import multer from "multer";
import { protect } from "../middleware/authMiddleware.js";
import { uploadMedia, listMedia } from "../controllers/mediaController.js";

const upload = multer({ dest: "uploads/" });
const router = express.Router();

router.use(protect);

router.get("/", listMedia);
router.post("/", upload.single("file"), uploadMedia);

export default router;

