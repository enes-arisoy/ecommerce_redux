import { createSlice } from "@reduxjs/toolkit";
import { productsData } from "../../data/dummydata";

const initialState = {
  filteredProducts: productsData,
  singleProduct: null,
};

export const productsSlice = createSlice({
  name: "products",
  initialState,

  reducers: {
    // filterProducts: (state, action) => {
    //  state.filteredProducts = productsData.filter(
    //    (data) => data.type === action.payload
    //  );

    getSingleProduct: (state, action) => {
      state.singleProduct = productsData.find(
        (data) => data.id === Number(action.payload)
      );
    },
  },
});

export const { filterProducts, getSingleProduct } =
  productsSlice.actions;

export default productsSlice.reducer;