import { Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProductCategory, ProductFinish, ProductShade } from '../types/store';

interface ShadePreviewImageProps {
  imageUrl: string;
  alt: string;
  category?: ProductCategory;
  finish?: ProductFinish;
  activeShade?: ProductShade;
  className?: string;
  imageClassName?: string;
}

export function ShadePreviewImage({
  imageUrl,
  alt,
  activeShade,
  className = '',
  imageClassName = '',
}: ShadePreviewImageProps) {
  const displayUrl =
    activeShade?.image_url || activeShade?.imageUrl || imageUrl;
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [displayUrl]);

  return (
    <div className={`relative overflow-hidden bg-[#FFF7FA] ${className}`}>
      {!imgError && displayUrl ? (
        <img
          src={displayUrl}
          alt={activeShade ? `${alt} — ${activeShade.name}` : alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover transition-transform duration-300 ${imageClassName}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 bg-gradient-to-br from-[#FFF4F8] to-[#FCE7F0]">
          <Sparkles className="w-6 h-6 text-[#C44572] opacity-80" aria-hidden="true" />
          <span className="text-xs font-medium text-[#6E5660] text-center">
            {activeShade ? activeShade.name : alt}
          </span>
        </div>
      )}
    </div>
  );
}
