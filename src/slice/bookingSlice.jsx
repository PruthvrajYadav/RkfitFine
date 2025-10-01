import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "https://resoriaback.onrender.com";

export const createBooking = createAsyncThunk(
  "booking/createBooking",
  async (bookingData, { getState }) => {
    const token = getState().user.data?.token;
    const res = await axios.post(API_URL, bookingData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  }
);

export const fetchBookings = createAsyncThunk(
  "booking/fetchBookings",
  async (_, { getState }) => {
    const token = getState().user.data?.token;
    const res = await axios.get(API_URL, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  }
);

const bookingSlice = createSlice({
  name: "booking",
  initialState: { bookings: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createBooking.pending, (state) => {
        state.loading = true;
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings.push(action.payload);
      })
      .addCase(fetchBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings = action.payload;
      })
      .addCase(createBooking.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default bookingSlice.reducer;
