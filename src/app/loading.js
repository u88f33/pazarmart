"use client";

import Image from "next/image";

export default function LoadingScreen({ logoSrc = "/media/images/logo/logo-bg-null.png", alt = "Site Logo" }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-neutral-950"
      role="status"
      aria-label="Loading"
    >
      {/* Container that scales smoothly across small, medium, and large screens */}
      <div className="relative flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 lg:w-48 lg:h-48">
        
        {/* Revolving Arc */}
        <svg
          className="absolute inset-0 w-full h-full animate-spin"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Optional subtle background ring */}
          <circle
            cx="50"
            cy="50"
            r="46"
            stroke="#df5414"
            strokeOpacity="0.15"
            strokeWidth="3"
          />
          {/* Spinning #df5414 arc */}
          <path
            d="M50 4 A46 46 0 0 1 96 50"
            stroke="#df5414"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>

        {/* Centered Logo */}
        <div className="relative w-12 h-12 sm:w-30 sm:h-30 md:w-40 md:h-40 lg:w-50 lg:h-50">
          <Image
            src={logoSrc}
            alt={alt}
            fill
            priority
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
}