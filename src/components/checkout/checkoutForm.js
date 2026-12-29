
"use client";

import { useState } from "react";
import PaymentMethod from "./PaymentMethod";

export default function CheckoutForm() {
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

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    console.log("Customer Information:", formData);

    // Order placement will be implemented in Task 25.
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

      <button
        type="submit"
        className="rounded-lg bg-primary px-6 py-3 font-medium text-white transition cursor-pointer hover:bg-orange-700 dark:text-white"
      >
        Continue to Order
      </button>

    </form>
  );
}
