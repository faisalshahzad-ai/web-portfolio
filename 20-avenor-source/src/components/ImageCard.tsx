import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ImageCardProps {
  src: string;
  alt: string;
  aspectClass?: string;
  objectPosition?: string;
  caption?: string;
  kicker?: string;
  className?: string;
  tiltOnHover?: boolean;
  onClick?: () => void;
  cursorLabel?: string;
}

export function ImageCard({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  objectPosition = 'center center',
  caption,
  kicker,
  className = '',
  tiltOnHover = false,
  onClick,
  cursorLabel,
}: ImageCardProps) {
  const [failed, setFailed] = useState(false);

  const inner = (
    <div
      data-cursor={cursorLabel}
      className={`group relative overflow-hidden rounded-xl bg-black/15 ${aspectClass} ${className} ${
        tiltOnHover ? 'transition-transform duration-500 hover:-rotate-[0.6deg]' : ''
      }`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover av-image-zoom"
          style={{ objectPosition }}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-neutral-800 to-neutral-900 text-neutral-300">
          <ImageIcon className="w-7 h-7 mb-2 opacity-60" />
          <span className="font-display text-lg">{caption || alt}</span>
        </div>
      )}

      {(caption || kicker) && (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />
          <div className="absolute bottom-0 left-0 right-0 p-5 text-white transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
            {kicker && (
              <p className="text-[11px] uppercase tracking-[0.14em] text-white/80 mb-1">
                {kicker}
              </p>
            )}
            {caption && (
              <p className="font-display text-xl sm:text-2xl font-medium leading-tight">
                {caption}
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="w-full text-left block focus-visible:outline-offset-4 rounded-xl"
      >
        {inner}
      </button>
    );
  }

  return inner;
}
