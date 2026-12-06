import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  loading = 'eager',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-surface-container text-on-surface-variant overflow-hidden ${className}`}
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(circle at 30% 25%, rgba(185, 28, 28, 0.22), transparent 55%), radial-gradient(circle at 75% 80%, rgba(250, 250, 250, 0.08), transparent 50%)',
          }}
        />
        <span className="relative z-10 w-8 h-8 border border-outline-variant flex items-center justify-center font-label text-label-sm text-on-surface/70 mb-2">
          F
        </span>
        <span className="relative z-10 px-4 text-center font-label text-label-sm uppercase text-on-surface-variant">
          {fallbackLabel || alt}
        </span>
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
