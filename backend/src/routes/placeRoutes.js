import express from "express";
import { body } from "express-validator";
import { addPlace, getPlaces } from "../controllers/placeController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.use(protect);

router
  .route("/")
  .get(getPlaces)
  .post(
    [
      body("trip").notEmpty(),
      body("name").notEmpty(),
      body("visitedAt").optional().isISO8601(),
      body("rating").optional().isInt({ min: 1, max: 5 }),
    ],
    addPlace
  );

export default router;

