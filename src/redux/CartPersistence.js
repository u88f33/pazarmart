"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { setCart } from "@/redux/features/cart/cartSlice";

export default function CartPersistence() {
  const dispatch = useDispatch();

  // Initially contains empty array ([])
  const cartItems = useSelector((state) => state.cart.items);

  // Prevents setting the cartItems in localStorage with empty Array.
  const [ hydrated, setHydrated ] = useState( false );

  // Restore cart from localStorage
  useEffect(() => {
    try {
      // Get Cart Items from localStorage.
      const savedCart = localStorage.getItem("pazarmart-cart");

      // Check if the [pazarmart-cart] is stored.
      if ( savedCart ) {

        const parsedCart = JSON.parse( savedCart );

        if ( Array.isArray( parsedCart ) ) {
          // Change [cartItems] from empty Array ([]) to value stored in [parsedCart].
          dispatch( setCart( parsedCart ) );
        }
      }
      
    } catch (error) {
      console.error("Failed to restore cart:", error);
    } finally {
      setHydrated( true );
    }

  }, [dispatch]);

  // Save cart to localStorage
  useEffect(() => {
    if ( !hydrated ) return;

    try {
      localStorage.setItem(
        "pazarmart-cart",
        JSON.stringify(cartItems)
      );
    } catch ( err ) {
      console.log( `Failed to save Cart: ${err}` );
    }
    
  }, [cartItems, hydrated]);

  return null;
}
