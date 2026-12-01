import { useState } from 'react';
import { Layers } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  lazy?: boolean;
}

export function SafeImage({ src, alt, className = '', lazy = false }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#292B2E] to-[#202124] p-6 text-center text-[#A7A9AC] ${className}`}
      >
        <Layers className="mb-2 h-8 w-8 text-[#F47735]" aria-hidden="true" />
        <p className="max-w-xs text-xs leading-relaxed text-[#C8CACD]">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={lazy ? 'lazy' : 'eager'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
