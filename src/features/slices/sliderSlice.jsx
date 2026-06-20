import { createSlice } from "@reduxjs/toolkit";
import { sliderData } from './../../data/dummydata';

const sliderSlice = createSlice({
  name: "slider",
  initialState: {
    value: 0,
    length: sliderData.length,
  },
  reducers: {
    nextSlide(state) {
      state.value =
        state.value === state.length - 1 ? 0 : state.value + 1;
    },

    prevSlide(state) {
      state.value =
        state.value === 0 ? state.length - 1 : state.value - 1;
    },
    dotSlide(state, action) {
        state.value = action.payload;
    },
  },
});

export const { nextSlide, prevSlide, dotSlide } = sliderSlice.actions;
export default sliderSlice.reducer;
