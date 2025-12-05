import client from "./client";

export const listItems = (tripId) =>
  client.get("/itinerary", { params: { tripId } });

export const addItem = (data) => client.post("/itinerary", data);

export const deleteItem = (id) => client.delete(`/itinerary/${id}`);

