import client from "./client";

export const listMedia = (tripId) =>
  client.get("/media", { params: { tripId } });

export const uploadMedia = (formData) =>
  client.post("/media", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

