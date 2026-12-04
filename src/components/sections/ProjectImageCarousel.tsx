"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type ProjectImageCarouselProps = {
  title: string;
  images: [string, string];
};

export function ProjectImageCarousel({
  title,
  images,
}: ProjectImageCarouselProps) {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % images.length);
    }, 4000);

    return () => window.clearInterval(intervalId);
  }, [images.length]);

  return (
    <div
      className="absolute inset-0"
      role="group"
      aria-label={`${title} project images`}
    >
      {images.map((image, index) => (
        <Image
          key={image}
          src={image}
          alt={`${title} project view ${index + 1}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className={`object-cover grayscale-[12%] transition-[opacity,transform,filter] duration-700 group-hover:scale-[1.03] group-hover:grayscale-0 ${
            activeImage === index ? "opacity-100" : "scale-[1.02] opacity-0"
          }`}
          priority={index === 0}
          aria-hidden={activeImage !== index}
        />
      ))}

      <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-white/20 bg-[#07111f]/60 px-3 py-2 backdrop-blur-md">
        <span className="text-[9px] font-medium tracking-wide text-white">
          {String(activeImage + 1).padStart(2, "0")} / {images.length}
        </span>
        <div className="flex items-center gap-1" aria-hidden="true">
          {images.map((image, index) => (
            <span
              key={image}
              className={`h-1 rounded-full transition-all duration-300 ${
                activeImage === index ? "w-4 bg-accent" : "w-1 bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
