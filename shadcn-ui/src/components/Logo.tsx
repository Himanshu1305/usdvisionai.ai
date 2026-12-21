interface LogoProps {
  height?: number;
  className?: string;
}

/** Official USD Vision AI logo (gold, transparent). Source: scripts/brand/make_logo.py */
export default function Logo({ height = 44, className = '' }: LogoProps) {
  const width = Math.round((189 / 105) * height);
  return (
    <img
      src="/assets/usd-vision-ai-logo.svg"
      width={width}
      height={height}
      alt="USD Vision AI"
      className={className}
      decoding="async"
    />
  );
}
