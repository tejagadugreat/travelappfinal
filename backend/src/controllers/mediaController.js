import Media from "../models/Media.js";
import { uploader } from "../utils/cloudinary.js";

export const uploadMedia = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  const { tripId, type } = req.body;

  const uploaded = await uploader(req.file.path, type === "document" ? "raw" : "auto");

  const media = await Media.create({
    trip: tripId,
    user: req.user._id,
    url: uploaded.secure_url,
    publicId: uploaded.public_id,
    type: type || "image",
    title: req.file.originalname,
  });

  res.status(201).json(media);
};

export const listMedia = async (req, res) => {
  const { tripId } = req.query;
  const filter = { user: req.user._id };
  if (tripId) filter.trip = tripId;
  const items = await Media.find(filter).sort({ createdAt: -1 });
  res.json(items);
};

