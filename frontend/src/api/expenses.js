import client from "./client";

export const listExpenses = (tripId) =>
  client.get("/expenses", { params: { tripId } });

export const addExpense = (data) => client.post("/expenses", data);

export const deleteExpense = (id) => client.delete(`/expenses/${id}`);

