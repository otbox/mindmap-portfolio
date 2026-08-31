"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

interface ImageCarouselProps {
  images: string[];
  alt: string;
  width: number;
  height?: number;
  className?: string;
  /** Stop carousel pointer events from starting a node drag */
  nodrag?: boolean;
}

export default function ImageCarousel({
  images,
  alt,
  width,
  height = 140,
  className = "",
  nodrag = true,
}: ImageCarouselProps) {
  const [index, setIndex] = useState(0);
  const slides = images.filter(Boolean);
  const slidesKey = slides.join("|");

  useEffect(() => {
    setIndex(0);
  }, [slidesKey]);

  const go = useCallback(
    (direction: -1 | 1) => {
      setIndex((current) => {
        const len = slides.length;
        if (len === 0) return 0;
        return (current + direction + len) % len;
      });
    },
    [slides.length]
  );

  if (slides.length === 0) {
    return (
      <div className={`mindmap-project-image mindmap-project-image-placeholder ${className}`}>
        <span>💻</span>
      </div>
    );
  }

  const current = slides[Math.min(index, slides.length - 1)];

  return (
    <div
      className={`image-carousel mindmap-project-image ${className} ${nodrag ? "nodrag nopan" : ""}`}
      style={{ height }}
    >
      <Image
        src={current}
        alt={`${alt} — ${index + 1}/${slides.length}`}
        width={Math.round(width)}
        height={height}
        className="image-carousel-img"
        unoptimized
      />

      {slides.length > 1 && (
        <>
          <button
            type="button"
            className="image-carousel-btn image-carousel-prev nodrag nopan"
            aria-label="Imagem anterior"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            onPointerDown={(e) => e.stopPropagation()}
          >
            ‹
          </button>
          <button
            type="button"
            className="image-carousel-btn image-carousel-next nodrag nopan"
            aria-label="Próxima imagem"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            onPointerDown={(e) => e.stopPropagation()}
          >
            ›
          </button>
          <div className="image-carousel-dots nodrag nopan">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`image-carousel-dot${i === index ? " active" : ""}`}
                aria-label={`Ir para imagem ${i + 1}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex(i);
                }}
                onPointerDown={(e) => e.stopPropagation()}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/** Merge legacy imageUrl with imageUrls array */
export function resolveProjectImages(
  imageUrls?: string[] | null,
  imageUrl?: string | null
): string[] {
  const fromArray = imageUrls?.filter(Boolean) ?? [];
  if (fromArray.length > 0) return fromArray;
  if (imageUrl) return [imageUrl];
  return [];
}
