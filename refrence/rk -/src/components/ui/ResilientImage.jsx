import { useState } from 'react';
import { Building2 } from 'lucide-react';

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = 'w-full h-full',
  loading = 'lazy',
  fallbackTitle,
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EFEBE3] text-[#524B43] p-6 text-center border border-[#231F1B]/12 ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-7 h-7 mb-2 text-[#8C6B4A]" aria-hidden="true" />
        <p className="text-xs font-mono uppercase tracking-wider text-[#231F1B]">
          {fallbackTitle ?? 'Architectural Plate'}
        </p>
        <p className="text-xs mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EFEBE3] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
