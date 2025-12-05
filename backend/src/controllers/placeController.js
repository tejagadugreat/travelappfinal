import { validationResult } from "express-validator";
import Place from "../models/Place.js";

export const addPlace = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const place = await Place.create({ ...req.body, user: req.user._id });
  res.status(201).json(place);
};

export const getPlaces = async (req, res) => {
  const { tripId } = req.query;
  const filter = { user: req.user._id };
  if (tripId) filter.trip = tripId;
  const places = await Place.find(filter).sort({ visitedAt: -1 });
  res.json(places);
};

