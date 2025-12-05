import { validationResult } from "express-validator";
import Trip from "../models/Trip.js";
import Expense from "../models/Expense.js";
import Place from "../models/Place.js";
import ItineraryItem from "../models/ItineraryItem.js";
import Media from "../models/Media.js";

export const createTrip = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const trip = await Trip.create({ ...req.body, user: req.user._id });
  res.status(201).json(trip);
};

export const getTrips = async (req, res) => {
  const trips = await Trip.find({ user: req.user._id }).sort({ startDate: -1 });
  res.json(trips);
};

export const getTrip = async (req, res) => {
  const trip = await Trip.findOne({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!trip) return res.status(404).json({ message: "Trip not found" });
  res.json(trip);
};

export const updateTrip = async (req, res) => {
  const trip = await Trip.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true }
  );
  if (!trip) return res.status(404).json({ message: "Trip not found" });
  res.json(trip);
};

export const deleteTrip = async (req, res) => {
  const trip = await Trip.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!trip) return res.status(404).json({ message: "Trip not found" });
  await Expense.deleteMany({ trip: trip._id });
  await Place.deleteMany({ trip: trip._id });
  await ItineraryItem.deleteMany({ trip: trip._id });
  await Media.deleteMany({ trip: trip._id });
  res.json({ message: "Trip removed" });
};

export const getSummary = async (req, res) => {
  const { id } = req.params;
  const match = { trip: id, user: req.user._id };
  const expenses = await Expense.aggregate([
    { $match: match },
    { $group: { _id: "$currency", total: { $sum: "$amount" } } },
  ]);
  const placesCount = await Place.countDocuments({ trip: id, user: req.user._id });
  res.json({ expenses, placesCount });
};

