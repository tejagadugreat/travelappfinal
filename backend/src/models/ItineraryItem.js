import mongoose from "mongoose";

const itineraryItemSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    trip: { type: mongoose.Schema.Types.ObjectId, ref: "Trip", required: true },
    title: { type: String, required: true },
    description: { type: String },
    day: { type: Date, required: true },
    time: { type: String },
    location: { type: String },
  },
  { timestamps: true }
);

const ItineraryItem = mongoose.model("ItineraryItem", itineraryItemSchema);
export default ItineraryItem;

