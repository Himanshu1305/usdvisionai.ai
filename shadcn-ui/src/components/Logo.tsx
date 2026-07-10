import { useId } from 'react';

interface LogoProps {
  height?: number;
  className?: string;
}

export default function Logo({ height = 44, className = '' }: LogoProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const maskId = `usd-eye-${uid}`;
  const width = (280 / 90) * height;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 280 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="USD Vision AI — Where Vision Meets Automation"
      className={className}
    >
      <defs>
        <mask id={maskId}>
          {/* white = render, black = cut out */}
          <rect width="280" height="90" fill="white" />
          {/*
            Horizontal eye slit on the D — lens / vesica piscis shape.
            Font metrics at 64px Impact (system fallback), letter-spacing 4, x-start 2:
              U ≈ x 2–40,  gap → S ≈ x 44–77,  gap → D ≈ x 81–118
              D centre-x ≈ 100,  cap-height centre-y ≈ 38  (baseline 62, cap ~48 px)
            Bebas Neue (preferred, narrower): D ≈ x 72–105, centre ≈ 88
            Lens is 46 px wide centred at x=94 to span D in both fonts.
          */}
          <path
            d="M71,38 C79,31 109,31 117,38 C109,45 79,45 71,38 Z"
            fill="black"
          />
        </mask>
      </defs>

      {/* USD wordmark — eye slit cut via mask */}
      <g mask={`url(#${maskId})`}>
        <text
          x="2"
          y="62"
          fontFamily="'Bebas Neue','Arial Narrow',Impact,sans-serif"
          fontSize="64"
          fontWeight="900"
          letterSpacing="4"
          fill="#c9a961"
        >
          USD
        </text>
      </g>

      {/* Pupil — gold dot inside the slit, rendered above the mask */}
      <circle cx="94" cy="38" r="4" fill="#c9a961" />

      {/* Thin separator line spanning estimated USD text width */}
      <line
        x1="2"
        y1="67"
        x2="126"
        y2="67"
        stroke="#c9a961"
        strokeWidth="1"
        strokeOpacity="0.65"
      />

      {/* VISION AI — centred under USD */}
      <text
        x="64"
        y="82"
        fontFamily="'Montserrat','Gill Sans MT',Arial,sans-serif"
        fontSize="12"
        fontWeight="400"
        letterSpacing="6"
        fill="#c9a961"
        textAnchor="middle"
      >
        VISION AI
      </text>
    </svg>
  );
}
