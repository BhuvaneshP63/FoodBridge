import { useState } from 'react';
import { Utensils } from 'lucide-react';

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1B4332]/15 via-[#FAF8F3] to-[#D96B27]/15 dark:from-[#1B4332]/40 dark:via-[#121E18] dark:to-[#D96B27]/20 p-6 text-center ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B4332]/10 text-[#1B4332] dark:bg-white/10 dark:text-[#A3E635]">
          <Utensils className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="text-sm font-medium text-[#17231D] dark:text-[#EDF3EE]">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
