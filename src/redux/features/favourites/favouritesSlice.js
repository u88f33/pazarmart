
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const favouritesSlice = createSlice({
  name: "favourites",
  initialState,

  reducers: {
    // Add product to wishlist
    addToFavourites: (state, action) => {
      const product = action.payload;

      const exists = state.items.some(
        (item) => item.id === product.id
      );

      if (!exists) {
        state.items.push(product);
      }
    },

    // Remove product from wishlist
    removeFromFavourites: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    // Clear wishlist
    clearFavourites: (state) => {
      state.items = [];
    },

    // Restore wishlist from localStorage
    setFavourites: (state, action) => {
      state.items = action.payload;
    },
  },
});

export const {
  addToFavourites,
  removeFromFavourites,
  clearFavourites,
  setFavourites,
} = favouritesSlice.actions;

export default favouritesSlice.reducer;
