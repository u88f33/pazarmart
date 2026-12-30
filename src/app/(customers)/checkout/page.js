
"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { ShoppingBag } from "lucide-react";
import CheckoutForm from "@/components/checkout/checkoutForm";

import {
  selectCartItems,
  selectCartSubtotal,
} from "@/redux/features/cart/cartSelectors";
import Image from "next/image";

export default function CheckoutPage() {
  const cartItems = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);

  const shipping = subtotal >= 100 ? 0 : 10;

  const total = subtotal + shipping;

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
              <CheckoutForm cartItems={cartItems} />
            </div>

            {/* Order Summary */}
            <div className="space-y-5">

              <div className="border-b border-primary py-4 dark:text-white">
                <div className="flex justify-between text-xl">
                  <span className="font-bold dark:text-white">Total Items: </span>
                  <span>{ cartItems.length }</span>
                </div>
              </div>

              <div className="border-b border-primary pb-4 dark:text-white">
                <div className="flex justify-between text-xl">
                  <span className="font-bold dark:text-white">Shipping: </span>
                  <span>{ shipping }</span>
                </div>
              </div>

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3"
                >

                  <div className="relative h-16 w-16 shrink-0 rounded-lg bg-neutral-100 dark:bg-neutral-300">
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      width={22}
                      height={22}
                      className="h-full w-full rounded-lg object-contain p-2"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-md font-medium dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs text-neutral-500 dark:text-white">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <p className="text-md font-semibold dark:text-white">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>

                </div>
              ))}

              <div className="mb-6 border-t border-primary py-4">
                <div className="flex justify-between text-xl">
                  <span className="font-bold dark:text-white">Price: </span>
                  <span className="dark:text-white">{ total.toFixed(2) }</span>
                </div>
              </div>

            </div>

          </div>
        )}

      </main>
    </div>
  );
}
