type IconProps = { className?: string };

export function PhoneIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M6.6 2.5h2.9c.5 0 .9.3 1 .8l.9 4.1c.1.4-.1.8-.4 1L8.9 9.900c1.200 2.400 3.100 4.300 5.500 5.500l1.500-2.100c.2-.3.6-.5 1-.4l4.100.9c.5.1.8.5.8 1v2.900c0 1.200-1 2.300-2.300 2.300C10.200 20 4 13.800 4 4.800c0-1.300 1-2.300 2.600-2.300z" />
    </svg>
  );
}

export function PinIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.500A2.500 2.500 0 1 1 12 6.500a2.500 2.500 0 0 1 0 5z" />
    </svg>
  );
}

export function ArrowIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="square"
    >
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function PlusIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="square"
    >
      <path d="M12 4v16M4 12h16" />
    </svg>
  );
}

/** Small warning triangle used as a divider between ticker words. */
export function TriangleIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 3 22.500 21h-21L12 3zm0 5.200L6.300 18h11.400L12 8.200z" />
    </svg>
  );
}
