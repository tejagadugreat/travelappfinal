import client from "./client";

export const listPlaces = (tripId) =>
  client.get("/places", { params: { tripId } });

export const addPlace = (data) => client.post("/places", data);

