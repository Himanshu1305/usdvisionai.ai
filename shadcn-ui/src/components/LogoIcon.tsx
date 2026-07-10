import { useId } from 'react';

interface LogoIconProps {
  size?: number;
  className?: string;
}

export default function LogoIcon({ size = 40, className = '' }: LogoIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const maskId = `usd-icon-eye-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="USD Vision AI"
      className={className}
    >
      <defs>
        <mask id={maskId}>
          <rect width="80" height="80" fill="white" />
          {/*
            Eye slit scaled for the icon viewport.
            font-size=44, letter-spacing=2, x-start=3, y-baseline=55:
              Impact: U≈x3–27, gap→S≈x29–51, gap→D≈x53–77  D-centre-x≈65
              cap-height≈31px → D top≈24, D-centre-y≈(24+55)/2=39
            Lens: 18 px wide × 8 px tall centred at (65, 39)
          */}
          <path
            d="M56,39 C59,35 71,35 74,39 C71,43 59,43 56,39 Z"
            fill="black"
          />
        </mask>
      </defs>

      {/* USD wordmark */}
      <g mask={`url(#${maskId})`}>
        <text
          x="3"
          y="55"
          fontFamily="'Bebas Neue','Arial Narrow',Impact,sans-serif"
          fontSize="44"
          fontWeight="900"
          letterSpacing="2"
          fill="#c9a961"
        >
          USD
        </text>
      </g>

      {/* Pupil */}
      <circle cx="65" cy="39" r="2.5" fill="#c9a961" />
    </svg>
  );
}
