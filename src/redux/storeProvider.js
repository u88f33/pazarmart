"use client";

import { useState } from "react";
import { Provider } from "react-redux";
import { makeStore } from "./store";
import CartPersistence from "./CartPersistence";
import FavouritesPersistence from "./favouritesPersistence";


export default function StoreProvider({ children }) {

    const [store] = useState(() => makeStore());

    return (
        <Provider store={store}>
            <CartPersistence />
            <FavouritesPersistence />
            {children}
        </Provider>
    );
}