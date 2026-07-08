interface LogoProps {
  size?: 'nav' | 'footer' | 'icon';
  className?: string;
}

export default function Logo({ size = 'nav', className = '' }: LogoProps) {
  const px = size === 'nav' ? 36 : size === 'footer' ? 28 : 32;

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg
        width={px}
        height={px}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Hexagon outline */}
        <path
          d="M20 2 L36 11 L36 29 L20 38 L4 29 L4 11 Z"
          stroke="#c9a961"
          strokeWidth="1.6"
          fill="rgba(201,169,97,0.06)"
        />
        {/* Neural node — centre */}
        <circle cx="20" cy="20" r="2.5" fill="#c9a961" />
        {/* Top-left node */}
        <circle cx="12" cy="14" r="1.8" fill="#c9a961" fillOpacity="0.75" />
        {/* Top-right node */}
        <circle cx="28" cy="14" r="1.8" fill="#c9a961" fillOpacity="0.75" />
        {/* Bottom-left node */}
        <circle cx="12" cy="26" r="1.8" fill="#c9a961" fillOpacity="0.75" />
        {/* Bottom-right node */}
        <circle cx="28" cy="26" r="1.8" fill="#c9a961" fillOpacity="0.75" />
        {/* Connections: outer nodes → centre */}
        <line x1="12" y1="14" x2="20" y2="20" stroke="#c9a961" strokeWidth="0.9" strokeOpacity="0.55" />
        <line x1="28" y1="14" x2="20" y2="20" stroke="#c9a961" strokeWidth="0.9" strokeOpacity="0.55" />
        <line x1="12" y1="26" x2="20" y2="20" stroke="#c9a961" strokeWidth="0.9" strokeOpacity="0.55" />
        <line x1="28" y1="26" x2="20" y2="20" stroke="#c9a961" strokeWidth="0.9" strokeOpacity="0.55" />
        {/* Cross connections */}
        <line x1="12" y1="14" x2="28" y2="14" stroke="#c9a961" strokeWidth="0.6" strokeOpacity="0.3" />
        <line x1="12" y1="26" x2="28" y2="26" stroke="#c9a961" strokeWidth="0.6" strokeOpacity="0.3" />
      </svg>

      {size !== 'icon' && (
        <div className="flex flex-col leading-none">
          <span
            className="font-bold gradient-text tracking-wide"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: size === 'nav' ? '1.1rem' : '0.9rem',
              letterSpacing: '0.04em',
            }}
          >
            USD VISION AI
          </span>
          {size === 'footer' && (
            <span className="text-[0.6rem] text-[#c9a961]/60 tracking-widest uppercase mt-0.5">
              Premium AI Solutions
            </span>
          )}
        </div>
      )}
    </div>
  );
}
