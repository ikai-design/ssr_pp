/** Chrome mark (lucide-react no longer ships brand icons). Shapes copied from the prototype's #i-chrome. */
export function ChromeIcon({ size = 18, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 8.5h8.5M9 14l-4.3-7.4M15 14l-4.2 7.4" />
    </svg>
  );
}
