import { createSlice } from "@reduxjs/toolkit";

const saveCart = (items) =>
  localStorage.setItem("cartItems", JSON.stringify(items));

const getTotals = (items) => ({
  totalPrice: items.reduce(
    (sum, item) => sum + (item.quantity || 1) * (item.price || 0),
    0,
  ),
  totalItems: items.reduce((sum, item) => sum + (item.quantity || 1), 0),
});

const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

const initialState = {
  cartItems,
  ...getTotals(cartItems),
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { id, price, color, size, quantity = 1 } = action.payload;
      const existing = state.cartItems.find((item) => item.id === id);

      if (existing) {
        existing.quantity += quantity;
      } else {
        state.cartItems.push({
          ...action.payload,
          quantity,
          price: price || 0,
          color,
          size,
        });
      }

      Object.assign(state, getTotals(state.cartItems));
      saveCart(state.cartItems);
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item.id !== action.payload,
      );
      Object.assign(state, getTotals(state.cartItems));
      saveCart(state.cartItems);
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.cartItems.find((cartItem) => cartItem.id === id);

      if (!item) return;

      if (quantity <= 0) {
        state.cartItems = state.cartItems.filter(
          (cartItem) => cartItem.id !== id,
        );
      } else {
        item.quantity = quantity;
      }

      Object.assign(state, getTotals(state.cartItems));
      saveCart(state.cartItems);
    },

    clearCart: (state) => {
      state.cartItems = [];
      state.totalPrice = 0;
      state.totalItems = 0;
      saveCart([]);
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
