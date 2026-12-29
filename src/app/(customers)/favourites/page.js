
"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { Heart } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";

import { selectFavouritesItems } from "@/redux/features/favourites/favouritesSelectors";

export default function WishlistPage() {

  const favouriteItems = useSelector( selectFavouritesItems );

  return (
    <div className="dark:bg-neutral-800">

      <main className="container mx-auto min-h-screen justify-center px-4 py-10 sm:px-6 lg:px-8 dark:bg-neutral-800">

        <h1 className="mb-8 text-3xl font-bold dark:text-white">
          Favourites ({favouriteItems.length})
        </h1>

        {favouriteItems.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {favouriteItems.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="flex container flex-col items-center justify-center text-center">

            <Heart
              size={64}
              className="mb-5 text-neutral-400"
            />

            <h2 className="text-2xl font-bold">
              Your wishlist is empty
            </h2>

            <p className="mt-2 text-neutral-500">
              Save your favorite products here.
            </p>

            <Link
              href="/products"
              className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
            >
              Explore Products
            </Link>

          </div>
        )}

      </main>
    </div>
  );
}
