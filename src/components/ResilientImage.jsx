import React, { useState } from 'react';
import { ImageOff, Camera } from 'lucide-react';

/**
 * ResilientImage Component
 * Handles broken or rate-limited external brand CDN URLs cleanly.
 * Automatically tries fallback URLs or displays a fallback photography badge.
 */
export default function ResilientImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  aspectRatio = 'aspect-video',
  showBadge = false
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [usedFallback, setUsedFallback] = useState(false);

  const handleError = () => {
    if (fallbackSrc && !usedFallback) {
      setCurrentSrc(fallbackSrc);
      setUsedFallback(true);
    } else {
      setHasError(true);
      setIsLoading(false);
    }
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  return (
    <div className={`relative overflow-hidden bg-slate-900 ${aspectRatio} ${className}`}>
      {/* Loading Skeleton */}
      {isLoading && !hasError && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-800/80 animate-pulse">
          <Camera className="w-8 h-8 text-slate-600 animate-bounce" />
        </div>
      )}

      {/* Fallback Graphic if both URLs fail */}
      {hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-slate-900 border border-slate-800 text-slate-400">
          <ImageOff className="w-10 h-10 mb-2 text-amber-500/80" />
          <span className="text-xs font-semibold text-slate-300">{alt || 'Product Imagery'}</span>
          <span className="mt-1 text-[10px] text-slate-500 uppercase tracking-wider">Unsplash Backup Ready</span>
        </div>
      ) : (
        <img
          src={currentSrc}
          alt={alt || 'Camera product photo'}
          onError={handleError}
          onLoad={handleLoad}
          className={`w-full h-full object-cover transition-all duration-500 ${
            isLoading ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
          }`}
        />
      )}

      {/* Resiliency Badge */}
      {showBadge && usedFallback && (
        <span className="absolute bottom-2 left-2 z-20 px-2 py-0.5 text-[10px] font-semibold bg-amber-500/90 text-black rounded backdrop-blur-sm">
          Verified Backup Asset
        </span>
      )}
    </div>
  );
}
