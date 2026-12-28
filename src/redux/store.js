import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "./features/cart/cartSlice";
import favouritesReducer from "./features/favourites/favouritesSlice";

export const makeStore = () => {
    return configureStore({
        reducer: {
            cart: cartReducer,
            favourites: favouritesReducer,
        },
    });
};