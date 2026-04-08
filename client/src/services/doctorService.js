import api from "./api";

export const fetchDoctors = () => api.get("/doctors");
export const fetchDoctorById = (id) => api.get(`/doctors/${id}`);

