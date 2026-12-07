import { useEffect, useRef, useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { cn } from '../lib/utils';

export function WatermarkOverlay({
  label = 'DCB NOW / PREVIEW',
  position = 'center',
  tone = 'media',
  compact = false,
}) {
  const isSurface = tone === 'surface';

  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden select-none">
      {!isSurface && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/10" />
      )}

      {/* Large diagonal repeating / central protective watermark */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-4">
        <span
          className={cn(
            'font-serif font-semibold uppercase tracking-[0.26em] whitespace-nowrap select-none',
            compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-4xl md:text-5xl',
            isSurface
              ? 'text-[#141414]/15 dark:text-white/18'
              : 'text-white/45 [text-shadow:0_3px_18px_rgba(0,0,0,0.75)]'
          )}
        >
          DCB NOW
        </span>
        <span
          className={cn(
            'font-sans font-semibold uppercase tracking-[0.3em] whitespace-nowrap select-none',
            compact ? 'text-[10px] sm:text-xs' : 'text-xs sm:text-sm',
            isSurface
              ? 'text-[#141414]/25 dark:text-white/25'
              : 'text-white/65 [text-shadow:0_2px_10px_rgba(0,0,0,0.75)]'
          )}
        >
          WATERMARKED PREVIEW
        </span>
      </div>

      {/* Prominent preview stamp */}
      <div
        className={cn(
          'absolute z-10',
          position === 'center' && 'inset-x-0 bottom-4 flex justify-center',
          position === 'bottom-center' && 'bottom-3.5 left-1/2 -translate-x-1/2',
          position === 'bottom-left' && 'bottom-3.5 left-3.5'
        )}
      >
        <span
          className={cn(
            'inline-flex items-center rounded-lg font-semibold uppercase tracking-[0.2em] whitespace-nowrap shadow-md',
            compact ? 'px-3.5 py-1.5 text-[11px]' : 'px-4 py-2 text-xs sm:text-[13px]',
            isSurface
              ? 'bg-white/90 dark:bg-black/80 border border-black/20 dark:border-white/25 text-[#141414] dark:text-white backdrop-blur-sm'
              : 'bg-black/80 border border-white/25 text-white backdrop-blur-sm'
          )}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

export function WatermarkedMedia({
  src,
  alt,
  watermarked = true,
  watermarkLabel = 'DCB NOW / PREVIEW',
  watermarkPosition = 'bottom-center',
  compactWatermark = false,
  pendingLabel = 'Preview pending',
  pendingSublabel = '16:9 · Landscape preview',
  priority = false,
  className,
  imgClassName,
  onClick,
}) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    setHasError(false);
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        onClick={onClick}
        className={cn(
          'relative flex flex-col items-center justify-center bg-[#efeeea] dark:bg-[#191919] text-[#141414]/75 dark:text-white/70 border border-black/10 dark:border-white/10 select-none overflow-hidden',
          onClick && 'cursor-pointer',
          className
        )}
      >
        <ImageIcon className="w-5 h-5 opacity-45 mb-2.5" />
        <p className="text-xs font-medium text-[#141414] dark:text-white/80">{pendingLabel}</p>
        <p className="text-[11px] text-black/50 dark:text-white/45 mt-1">{pendingSublabel}</p>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      onContextMenu={watermarked ? (e) => e.preventDefault() : undefined}
      className={cn(
        'relative overflow-hidden bg-[#efeeea] dark:bg-[#191919] select-none',
        watermarked && 'no-save',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/[0.06] dark:bg-white/[0.06] animate-pulse"
        />
      )}

      <img
        ref={imgRef}
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        draggable={!watermarked}
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        onContextMenu={watermarked ? (e) => e.preventDefault() : undefined}
        className={cn(
          'w-full h-full object-cover transition-opacity duration-300',
          loaded ? 'opacity-100' : 'opacity-0',
          watermarked && 'no-save',
          imgClassName
        )}
      />

      {watermarked && (
        <WatermarkOverlay
          label={watermarkLabel}
          position={watermarkPosition}
          tone="media"
          compact={compactWatermark}
        />
      )}
    </div>
  );
}
