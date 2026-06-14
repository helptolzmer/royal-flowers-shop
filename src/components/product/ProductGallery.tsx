"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const hasImages = images.length > 0;

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-accent-light">
        {hasImages ? (
          <Image
            src={images[active]}
            alt={name}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
            priority
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-accent/40">
            <FlowerIcon />
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActive(index)}
              className={clsx(
                "relative aspect-[4/3] overflow-hidden rounded-md transition-all duration-200",
                active === index ? "ring-2 ring-accent" : "ring-1 ring-border hover:ring-accent/50"
              )}
              aria-label={`Pokaż zdjęcie ${index + 1}`}
            >
              <Image src={image} alt={`${name} - zdjęcie ${index + 1}`} fill className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function FlowerIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1}
      stroke="currentColor"
      className="h-24 w-24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 12a3 3 0 100-6 3 3 0 000 6zm0 0a3 3 0 100 6 3 3 0 000-6zm0 0a3 3 0 10-6 0 3 3 0 006 0zm0 0a3 3 0 106 0 3 3 0 00-6 0zm0 6v3m0-15V3"
      />
    </svg>
  );
}
