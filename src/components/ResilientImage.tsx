import { useState } from 'react';
import { HeartHandshake } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Fisioterapia Domiciliar',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#DCEBDD]/70 via-[#F3F5F1] to-[#DCEBDD]/40 p-8 text-center text-[#164D27] ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/80 text-[#0B6623]">
          <HeartHandshake className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="text-sm font-medium text-[#26332A]/80">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
