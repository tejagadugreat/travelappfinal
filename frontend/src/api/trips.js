import client from "./client";

export const getTrips = () => client.get("/trips");
export const createTrip = (data) => client.post("/trips", data);
export const getTrip = (id) => client.get(`/trips/${id}`);
export const updateTrip = (id, data) => client.put(`/trips/${id}`, data);
export const deleteTrip = (id) => client.delete(`/trips/${id}`);
export const getTripSummary = (id) => client.get(`/trips/${id}/summary`);

