import mongoose from "mongoose";

const mediaSchema = new mongoose.Schema(
  {
    trip: { type: mongoose.Schema.Types.ObjectId, ref: "Trip", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    url: { type: String, required: true },
    publicId: { type: String },
    type: { type: String, enum: ["image", "document"], default: "image" },
    title: { type: String },
  },
  { timestamps: true }
);

const Media = mongoose.model("Media", mediaSchema);
export default Media;

