import { createSlice } from "@reduxjs/toolkit";

const appointmentSlice = createSlice({
  name: "appointments",
  initialState: {
    items: []
  },
  reducers: {
    setAppointments: (state, action) => {
      state.items = action.payload;
    }
  }
});

export const { setAppointments } = appointmentSlice.actions;
export default appointmentSlice.reducer;

