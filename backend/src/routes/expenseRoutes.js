import express from "express";
import { body } from "express-validator";
import { addExpense, deleteExpense, getExpenses } from "../controllers/expenseController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.use(protect);

router
  .route("/")
  .get(getExpenses)
  .post(
    [
      body("trip").notEmpty(),
      body("amount").isNumeric(),
      body("category").optional().isString(),
      body("currency").optional().isString(),
    ],
    addExpense
  );

router.route("/:id").delete(deleteExpense);

export default router;

