"use client";

import { useState } from "react";

interface ProductImagesProps {
  images: string[];
  name: string;
}

export default function ProductImages({ images, name }: ProductImagesProps) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      {/* Main image */}
      <div className="overflow-hidden rounded-3xl shadow-2xl aspect-[3/4] bg-beige-light">
        <img
          src={images[active]}
          alt={name}
          className="w-full h-full object-cover transition-opacity duration-300"
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-3">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`overflow-hidden rounded-xl aspect-square w-20 flex-shrink-0 transition-all duration-200 ${
                active === i
                  ? "ring-2 ring-dark ring-offset-2"
                  : "opacity-60 hover:opacity-100"
              }`}
            >
              <img src={img} alt={`${name} ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
