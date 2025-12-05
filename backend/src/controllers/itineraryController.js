import { validationResult } from "express-validator";
import ItineraryItem from "../models/ItineraryItem.js";

export const addItem = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const item = await ItineraryItem.create({ ...req.body, user: req.user._id });
  res.status(201).json(item);
};

export const getItems = async (req, res) => {
  const { tripId } = req.query;
  const filter = { user: req.user._id };
  if (tripId) filter.trip = tripId;
  const items = await ItineraryItem.find(filter).sort({ day: 1 });
  res.json(items);
};

export const deleteItem = async (req, res) => {
  const item = await ItineraryItem.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!item) return res.status(404).json({ message: "Item not found" });
  res.json({ message: "Deleted" });
};

