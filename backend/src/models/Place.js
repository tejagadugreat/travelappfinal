import mongoose from "mongoose";

const placeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    trip: { type: mongoose.Schema.Types.ObjectId, ref: "Trip", required: true },
    name: { type: String, required: true },
    address: { type: String },
    coordinates: {
      lat: Number,
      lng: Number,
    },
    visitedAt: { type: Date, default: Date.now },
    rating: { type: Number, min: 1, max: 5 },
    notes: String,
  },
  { timestamps: true }
);

const Place = mongoose.model("Place", placeSchema);
export default Place;

