"use client";

import {
    Heart,
    ShoppingCart
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";

import {
  addToFavourites,
  removeFromFavourites,
} from "@/redux/features/favourites/favouritesSlice";


function ProductCard({ product }) {

  const dispatch = useDispatch();

  const isFavourite = useSelector( (state) => 
    state.favourites.items.some( item => String(item.id) === String(product.id) )
  );

  let favourites = useSelector( state => state.favourites.items );

  console.log({
    currentProduct: product.id,
    favourites: favourites.map( item => item.id ),
    isFavourite
  })

  
  function handleFavourites() {
    if (isFavourite) {
      dispatch(removeFromFavourites(product.id));
    } else {
      dispatch(addToFavourites(product));
    }
  }

  return (
            <div
              key={product.id}
              className="group overflow-hidden rounded-xl border border-neutral-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-neutral-700 dark:bg-neutral-800"
            >
                <div>
                    {/* Product Image */}
                    <div className="relative aspect-square overflow-hidden bg-neutral-100 dark:bg-neutral-800">

                        <Image
                          src={product.thumbnail}
                          alt={product.title}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                        <button
                          type="button"
                          onClick={handleFavourites}
                          className="absolute right-3 top-3 z-1000 cursor-pointer"
                        >
                          <Heart
                            size={26}
                            fill={isFavourite ? "red" : "none"}
                            color={isFavourite ? "red" : "black"}
                            stroke={"red"}
                          />
                        </button>
                    </div>
                </div>

              {/* Product Information */}
              <div className="p-3 sm:p-4">

                <p className="text-xs text-neutral-500 dark:text-neutral-200">
                  {product.category}
                </p>

                <h3 className="mt-1 line-clamp-1 text-sm font-semibold text-neutral-900 dark:text-white sm:text-base">
                  {product.title}
                </h3>

                {/* Price */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-base font-bold text-neutral-900 dark:text-white">
                    Rs.{product.price}
                  </span>
                </div>

                {/* Add to Cart Button */}
                <Link
                  href={`/products/${ product.id }`}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2.5 text-xs font-semibold cursor-pointer text-white transition hover:bg-blue-700 sm:text-sm lg:mt-4"
                >
                  <ShoppingCart size={16} />
                  Add to Cart
                </Link>

              </div>
            </div>
  )
}

export default ProductCard