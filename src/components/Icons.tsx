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

const servicePaths = {
  tow: (
    <>
      <path d="M2 16.5V7.5h9v9" />
      <path d="M11 10.5h4.5l3.5 3.5v2.5h-1.5" />
      <path d="M2 7.5 7 3" />
      <circle cx="6" cy="17" r="2" />
      <circle cx="15.5" cy="17" r="2" />
      <path d="M8 17h5.5" />
    </>
  ),
  wrench: (
    <path d="M14.7 6.3a4 4 0 0 0-5.3 5.3L3.5 17.5l3 3 5.9-5.9a4 4 0 0 0 5.3-5.3l-2.5 2.5-2.4-.6-.6-2.4z" />
  ),
  warning: (
    <>
      <path d="M12 3.5 2.5 20h19z" />
      <path d="M12 10v4.5M12 17.2v.1" />
    </>
  ),
  battery: (
    <>
      <rect x="3" y="7.5" width="18" height="12" rx="2" />
      <path d="M7 4.5v3M17 4.5v3M6.5 13.5h3.5M14 13.5h3.5M15.75 11.75v3.5" />
    </>
  ),
  tire: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 3v5.5M12 15.5V21M3 12h5.5M15.5 12H21" />
    </>
  ),
  transport: (
    <>
      <path d="M5 13.5 6.6 9.3A2 2 0 0 1 8.5 8h7a2 2 0 0 1 1.9 1.3l1.6 4.2" />
      <path d="M3 13.5h18v3.5H3z" />
      <path d="M6 20h12" />
    </>
  ),
};

export type ServiceIconName = keyof typeof servicePaths;

export function ServiceIcon({ name, className = "" }: IconProps & { name: ServiceIconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {servicePaths[name]}
    </svg>
  );
}

/** The little yellow tow truck seen from above, driving down the road in the Ablauf section. */
export function TowTruckTop({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 36 76" className={className} aria-hidden="true">
      <rect x="3" y="2" width="30" height="42" rx="3" fill="#e0a400" />
      <path d="M8 8v30M14 8v30M22 8v30M28 8v30" stroke="#b88600" strokeWidth="1.4" />
      <rect x="1" y="1" width="34" height="5" rx="1.5" fill="#14233d" />
      <path d="M1 1h6l-3 5H1zM11 1h6l-3 5h-6zM21 1h6l-3 5h-6zM31 1h4v5h-6z" fill="#ffc21a" />
      <rect x="2" y="44" width="32" height="28" rx="7" fill="#ffc21a" />
      <rect x="5.5" y="60" width="25" height="8" rx="2.5" fill="#14233d" />
      <rect x="9" y="47" width="18" height="5" rx="2" fill="#ff9a1a" />
      <rect x="0" y="54" width="3" height="5" rx="1" fill="#ffc21a" />
      <rect x="33" y="54" width="3" height="5" rx="1" fill="#ffc21a" />
      <circle cx="8" cy="72.5" r="2" fill="#fff6d6" />
      <circle cx="28" cy="72.5" r="2" fill="#fff6d6" />
    </svg>
  );
}
