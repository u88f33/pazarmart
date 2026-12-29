
"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { ShoppingBag } from "lucide-react";
import CheckoutForm from "@/components/checkout/checkoutForm";

import {
  selectCartItems,
  selectCartSubtotal,
} from "@/redux/features/cart/cartSelectors";

export default function CheckoutPage() {
  const cartItems = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);

  return (
    <div className="dark:bg-neutral-800">
      <main className="container mx-auto min-h-screen px-4 py-10 sm:px-6 lg:px-8 dark:bg-neutral-800">

        <h1 className="mb-8 text-3xl font-bold dark:text-white">
          Checkout
        </h1>

        {cartItems.length === 0 ? (
          <div className="flex min-h-100 flex-col items-center justify-center text-center">

            <ShoppingBag
              size={64}
              className="mb-5 text-neutral-400"
            />

            <h2 className="text-2xl font-bold">
              Your cart is empty
            </h2>

            <p className="mt-2 text-neutral-500">
              Add some products before proceeding to checkout.
            </p>

            <Link
              href="/products"
              className="mt-6 rounded-lg bg-primary px-6 py-3 text-white"
            >
              Start Shopping
            </Link>

          </div>
        ) : (

          <div className="grid gap-10 lg:grid-cols-3">

            {/* Customer Information */}
            <div className="rounded-xl border border-neutral-300 p-5 dark:border-primary lg:col-span-2">
              <CheckoutForm />
            </div>

            {/* Order Summary */}
            <div className="h-fit rounded-xl border border-neutral-200 p-5 dark:border-primary dark:shadow-sm dark:shadow-primary">

              <h2 className="mb-5 text-xl font-bold dark:text-white">
                Your Order
              </h2>

              <div className="space-y-4">

                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between gap-4 text-sm"
                  >
                    <span className="text-neutral-500 dark:text-white">
                      {item.title} × {item.quantity}
                    </span>

                    <span className="font-medium dark:text-white">
                      Rs. {(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}

              </div>

              <div className="mt-5 space-y-3 border-t border-neutral-200 pt-5 dark:border-neutral-800">

                <div className="flex justify-between">
                  <span className="text-neutral-500 dark:text-white">
                    Subtotal
                  </span>

                  <span className="dark:text-white">
                    Rs. {subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-neutral-500 dark:text-white">
                    Shipping
                  </span>

                  <span className="text-green-600 dark:text-white">
                    Free
                  </span>
                </div>

                <div className="flex justify-between border-t border-neutral-200 pt-4 font-bold dark:border-neutral-800 dark:text-white">
                  <span>Total</span>

                  <span>
                    Rs. {subtotal.toFixed(2)}
                  </span>
                </div>

              </div>

            </div>

          </div>
        )}

      </main>
    </div>
  );
}
