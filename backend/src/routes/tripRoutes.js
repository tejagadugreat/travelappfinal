import express from "express";
import { body } from "express-validator";
import {
  createTrip,
  deleteTrip,
  getTrip,
  getTrips,
  updateTrip,
  getSummary,
} from "../controllers/tripController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router
  .route("/")
  .get(getTrips)
  .post(
    [
      body("title").notEmpty(),
      body("destination").notEmpty(),
      body("startDate").isISO8601(),
      body("endDate").isISO8601(),
    ],
    createTrip
  );

router.route("/:id").get(getTrip).put(updateTrip).delete(deleteTrip);
router.get("/:id/summary", getSummary);

export default router;

