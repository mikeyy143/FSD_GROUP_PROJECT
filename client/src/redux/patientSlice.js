import { createSlice } from "@reduxjs/toolkit";

const patientSlice = createSlice({
  name: "patients",
  initialState: {
    profile: null
  },
  reducers: {
    setPatientProfile: (state, action) => {
      state.profile = action.payload;
    }
  }
});

export const { setPatientProfile } = patientSlice.actions;
export default patientSlice.reducer;

