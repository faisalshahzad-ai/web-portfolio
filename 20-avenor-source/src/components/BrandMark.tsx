interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = '' }: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="22"
        height="22"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M16 4L28 28H22.8L16 14.2L9.2 28H4L16 4Z"
          fill="currentColor"
        />
        <rect x="11.5" y="21.5" width="9" height="2" fill="var(--av-accent)" />
      </svg>
      <span
        className="font-display text-xl sm:text-[22px] font-semibold tracking-[0.18em] leading-none"
      >
        AVENOR
      </span>
    </span>
  );
}
