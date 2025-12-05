import express from "express";
import { body } from "express-validator";
import { addItem, deleteItem, getItems } from "../controllers/itineraryController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.use(protect);

router
  .route("/")
  .get(getItems)
  .post(
    [
      body("trip").notEmpty(),
      body("title").notEmpty(),
      body("day").isISO8601(),
      body("time").optional().isString(),
    ],
    addItem
  );

router.route("/:id").delete(deleteItem);

export default router;

