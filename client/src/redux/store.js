import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import doctorReducer from "./doctorSlice";
import appointmentReducer from "./appointmentSlice";
import notificationReducer from "./notificationSlice";
import patientReducer from "./patientSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    doctors: doctorReducer,
    appointments: appointmentReducer,
    notifications: notificationReducer,
    patients: patientReducer
  }
});

export default store;

