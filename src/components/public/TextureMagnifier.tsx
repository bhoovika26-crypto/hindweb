'use client';

import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { StorageImage } from './StorageImage';

export function TextureMagnifier({
  imageUrl,
  fallbackUrl,
  alt,
  title,
  subtitle,
}: {
  imageUrl: string;
  fallbackUrl?: string;
  alt: string;
  title: string;
  subtitle: string;
}) {
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [hovering, setHovering] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPos({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  };

  return (
    <div
      data-cursor="ZOOM"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onMouseMove={handleMove}
      className="relative overflow-hidden rounded-sm border border-[#494331]/20 bg-[#222222] aspect-[16/9] select-none"
    >
      <StorageImage
        src={imageUrl}
        fallbackSrc={fallbackUrl}
        loading="lazy"
        decoding="async"
        alt={alt}
        className="h-full w-full object-cover transition-transform duration-500"
        style={{
          transform: hovering ? 'scale(1.85)' : 'scale(1)',
          transformOrigin: `${pos.x}% ${pos.y}%`,
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#222222]/80 via-transparent to-transparent" />
      <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex items-end justify-between text-[#DCE0D9]">
        <div>
          <p className="label-eyebrow text-[#C1BCAC]">Wood Texture Experience</p>
          <p className="font-display text-2xl sm:text-3xl mt-1">{title}</p>
          <p className="text-xs sm:text-sm text-[#C1BCAC] mt-1">{subtitle}</p>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#DCE0D9]/30 bg-[#222222]/60 px-3 py-1.5 text-xs tracking-wider uppercase">
          <ZoomIn className="h-3.5 w-3.5" /> Move to Inspect Grain
        </span>
      </div>
    </div>
  );
}
