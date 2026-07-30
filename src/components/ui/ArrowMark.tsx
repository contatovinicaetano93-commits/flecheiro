type ArrowMarkProps = {
  className?: string;
};

/** Minimal brand arrow: shaft + tip, pointed right. */
export function ArrowMark({ className = "" }: ArrowMarkProps) {
  return (
    <svg
      viewBox="0 0 64 24"
      className={className}
      fill="none"
      aria-hidden
    >
      <path
        d="M2 12 H48"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M40 4 L54 12 L40 20"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 7 L2 12 L6 17"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />
    </svg>
  );
}
