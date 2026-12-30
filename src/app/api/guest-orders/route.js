
import { NextResponse } from "next/server";

import { connectDB } from "@/lib/conn";
import Guest from "@/models/Guest";
import { sanitizeText } from "@/lib/sanitize";

export async function POST(request) {
  try {
    const body = await request.json();

    const { customer, items, paymentMethod } = body;

    // Validate customer information
    if (
      !customer?.fullName?.trim() ||
      !customer?.phone?.trim() ||
      !customer?.address?.trim() ||
      !customer?.city?.trim()
    ) {
      return NextResponse.json(
        { message: "Please provide all customer information." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(customer.email)) {
      return NextResponse.json(
        { message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // Validate cart items
    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { message: "Your cart is empty." },
        { status: 400 }
      );
    }

    if (items.length > 50) {
      return NextResponse.json(
        { message: "Too many products in one order." },
        { status: 400 }
      );
    }

    if (!["cod", "online"].includes(paymentMethod)) {
      return NextResponse.json(
        { message: "Invalid payment method." },
        { status: 400 }
      );
    }

    // Validate product IDs and quantities
    for (const item of items) {
      if (
        !Number.isInteger(Number(item.productId)) ||
        Number(item.productId) <= 0 ||
        !Number.isInteger(Number(item.quantity)) ||
        Number(item.quantity) < 1
      ) {
        return NextResponse.json(
          { message: "Invalid product or quantity." },
          { status: 400 }
        );
      }
    }

    // Fetch actual product information from DummyJSON
    const verifiedItems = await Promise.all(
      items.map(async (item) => {
        const response = await fetch(
          `https://dummyjson.com/products/${Number(item.productId)}`,
          { cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error("A product could not be found.");
        }

        const product = await response.json();
        const quantity = Number(item.quantity);

        if (product.stock < quantity) {
          throw new Error(
            `Insufficient stock for ${product.title}.`
          );
        }

        return {
          productId: product.id,
          title: product.title,
          price: product.price,
          quantity,
          image: product.thumbnail,
        };
      })
    );

    // Calculate totals on the server
    const subtotal = verifiedItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    const shipping = subtotal >= 100 ? 0 : 10;
    const total = subtotal + shipping;

    // Connect to MongoDB
    await connectDB();

    const sanitizedCustomer = {
      fullName: sanitizeText(customer.fullName),
      email: customer.email.trim().toLowerCase(),
      phone: customer.phone.trim(),
      address: sanitizeText(customer.address),
      city: sanitizeText(customer.city),
      nearestLandmark: sanitizeText(customer.nearestLandmark),
      postalCode: sanitizeText(customer.postalCode)
    };

    // Save guest order
    const order = await Guest.create({
      ...sanitizedCustomer,
      items: verifiedItems,
      subtotal,
      shipping,
      total,
      paymentMethod,
      orderStatus: "pending",
      paymentStatus: "pending",
    });

    return NextResponse.json(
      {
        message: "Guest order placed successfully.",
        orderId: order._id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Guest order error:", error);

    return NextResponse.json(
      {
        message: error.message || "Failed to place your order.",
      },
      { status: 500 }
    );
  }
}
