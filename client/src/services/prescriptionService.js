import api from "./api";

export const fetchPrescriptions = () => api.get("/prescriptions");

