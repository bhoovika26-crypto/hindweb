'use client';

import { useEffect, useRef, type ComponentPropsWithoutRef } from 'react';

export function StorageImage({ src, alt, fallbackSrc, onError, ...props }: ComponentPropsWithoutRef<'img'> & { src: string; alt: string; fallbackSrc?: string }) {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imageRef.current;
    // The browser can finish a failed request before React attaches onError.
    if (fallbackSrc && fallbackSrc !== src && img?.complete && !img.naturalWidth && img.getAttribute('src') === src) {
      img.src = fallbackSrc;
    }
  }, [src, fallbackSrc]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...props}
      key={src}
      ref={imageRef}
      src={src}
      alt={alt}
      onError={(event) => {
        const img = event.currentTarget;
        if (fallbackSrc && img.src !== new URL(fallbackSrc, document.baseURI).href) img.src = fallbackSrc;
        else onError?.(event);
      }}
    />
  );
}
