interface BrandMarkProps {
  className?: string;
  uid?: string;
}

export const BrandMark = ({ className, uid = "dh" }: BrandMarkProps) => {
  const borderId = `${uid}-border`;
  const markId = `${uid}-mark`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={borderId} x1="8" y1="112" x2="112" y2="8">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="42%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
        <linearGradient id={markId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="50%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>
      <rect
        x="4"
        y="4"
        width="112"
        height="112"
        rx="28"
        fill="#0B0C12"
        stroke={`url(#${borderId})`}
        strokeWidth="5"
      />
      <path
        d="M32 40L50 60L32 80"
        stroke={`url(#${markId})`}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M58 80H86" stroke="#10B981" strokeWidth="8" strokeLinecap="round" />
      <circle cx="82" cy="44" r="6" fill="#6366F1" />
    </svg>
  );
};
