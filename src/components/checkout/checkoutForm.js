"use client";

import { useState } from "react";
import PaymentMethod from "./PaymentMethod";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { clearCart } from "@/redux/features/cart/cartSlice";

export default function CheckoutForm({ cartItems }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    nearestLandmark: "",
    postalCode: "",
    paymentMethod: "cod"
  });

  const router = useRouter();
  const dispatch = useDispatch();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/guest-orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer: {
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            address: formData.address,
            city: formData.city,
            nearestLandmark: formData.nearestLandmark,
            postalCode: formData.postalCode,
          },

          items: cartItems.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
          })),

          paymentMethod: formData.paymentMethod,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to place order.");
      }

      dispatch( clearCart() );

      // Redirect to order confirmation
      router.push(`/order-confirmation/${data.orderId}`);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      <h2 className="text-xl font-bold dark:text-white">
        Customer Information
      </h2>

      <div className="grid gap-5 sm:grid-cols-2">

        <div>
          <label className="mb-2 block text-sm font-medium dark:text-white">
            Full Name
          </label>

          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
            className="w-full rounded-lg border border-neutral-300 bg-transparent px-4 py-3 outline-none focus:border-primary dark:border-neutral-500 dark:text-white"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium dark:text-white">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="example@email.com"
            required
            className="w-full rounded-lg border border-neutral-300 bg-transparent px-4 py-3 outline-none focus:border-primary dark:border-neutral-500 dark:text-white"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium dark:text-white">
            Phone Number
          </label>

          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            required
            className="w-full rounded-lg border border-neutral-300 bg-transparent px-4 py-3 outline-none focus:border-primary dark:border-neutral-500 dark:text-white"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium dark:text-white">
            City
          </label>

          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="Enter your city"
            required
            className="w-full rounded-lg border border-neutral-300 bg-transparent px-4 py-3 outline-none focus:border-primary dark:border-neutral-500 dark:text-white"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-medium dark:text-white">
            Complete Address
          </label>

          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="House number, street, area..."
            rows={3}
            required
            className="w-full resize-none rounded-lg border border-neutral-300 bg-transparent px-4 py-3 outline-none focus:border-primary dark:border-neutral-500 dark:text-white"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium dark:text-white">
            Nearest Landmark
          </label>

          <input
            type="text"
            name="nearestLandmark"
            value={formData.nearestLandmark}
            onChange={handleChange}
            placeholder="e.g. ABC Hospital"
            className="w-full rounded-lg border border-neutral-300 bg-transparent px-4 py-3 outline-none focus:border-primary dark:border-neutral-500 dark:text-white"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium dark:text-white">
            Postal Code
          </label>

          <input
            type="text"
            name="postalCode"
            value={formData.postalCode}
            onChange={handleChange}
            placeholder="Enter postal code"
            className="w-full rounded-lg border border-neutral-300 bg-transparent px-4 py-3 outline-none focus:border-primary dark:border-neutral-500 dark:text-white"
          />
        </div>

        <PaymentMethod 
          formData={formData}
          handleChange={handleChange}
        />

      </div>

      {error && (
        <p className="rounded-lg p-5 bg-red-800 text-md text-neutral-100 font-bold">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={ isSubmitting }
        className="rounded-lg bg-primary px-6 py-3 font-medium text-white transition cursor-pointer hover:bg-orange-700 dark:text-white"
      >
        { 
          isSubmitting? 
          <span className="inline-flex gap-3 items-center justify-between">
            Placing Order {" "}
            <svg
              className="h-6 w-6 animate-spin text-white"
              viewBox="0 0 50 50"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                className="opacity-20"
                cx="25"
                cy="25"
                r="20"
                stroke="currentColor"
                strokeWidth="5"
              />
              <circle
                cx="25"
                cy="25"
                r="20"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="31.4 94.2"
              />
            </svg>
          </span> : 
          "ُPlace Order" 
        }
      </button>

    </form>
  );
}
