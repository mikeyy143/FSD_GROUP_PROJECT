import { createSlice } from "@reduxjs/toolkit";

const doctorSlice = createSlice({
  name: "doctors",
  initialState: {
    items: [],
    loading: false
  },
  reducers: {
    setDoctors: (state, action) => {
      state.items = action.payload;
    }
  }
});

export const { setDoctors } = doctorSlice.actions;
export default doctorSlice.reducer;

