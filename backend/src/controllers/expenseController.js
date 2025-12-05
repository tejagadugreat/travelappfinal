import { validationResult } from "express-validator";
import Expense from "../models/Expense.js";

export const addExpense = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const expense = await Expense.create({
    ...req.body,
    user: req.user._id,
  });
  res.status(201).json(expense);
};

export const getExpenses = async (req, res) => {
  const { tripId } = req.query;
  const filter = { user: req.user._id };
  if (tripId) filter.trip = tripId;
  const expenses = await Expense.find(filter).sort({ spentAt: -1 });
  res.json(expenses);
};

export const deleteExpense = async (req, res) => {
  const exp = await Expense.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!exp) return res.status(404).json({ message: "Expense not found" });
  res.json({ message: "Deleted" });
};

