import {useState} from 'react';
import {ImageOff} from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F1F5F9] via-[#E2E8F0] to-[#DBEAFE] px-6 text-center text-[#334155] dark:from-[#0F172A] dark:via-[#1E293B] dark:to-[#172554] dark:text-[#CBD5E1] ${className}`}
      >
        <ImageOff className="h-7 w-7 opacity-60" strokeWidth={1.5} aria-hidden="true" />
        <span className="max-w-xs text-sm font-medium tracking-tight">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
