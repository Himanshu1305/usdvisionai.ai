interface LogoIconProps {
  size?: number;
  className?: string;
}

/** USD mark only (no "VISION AI" line), for small square spots. */
export default function LogoIcon({ size = 40, className = '' }: LogoIconProps) {
  return (
    <img
      src="/assets/usd-vision-ai-mark.svg"
      width={size}
      height={Math.round((77 / 172) * size)}
      alt="USD Vision AI"
      className={className}
      decoding="async"
    />
  );
}
