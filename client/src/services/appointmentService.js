import api from "./api";

export const createAppointment = (payload) => api.post("/appointments", payload);
export const fetchAppointments = () => api.get("/appointments");

