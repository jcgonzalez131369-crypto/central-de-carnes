export default function BullLogo({ className = "h-10 w-10", variant = "navy" }) {
  const ring = variant === "white" ? "#FFFFFF" : "#C41E3A";
  const bg = variant === "white" ? "transparent" : "#1B2A5E";
  const line = variant === "white" ? "#FFFFFF" : "#FFFFFF";
  const bgStroke = variant === "white" ? "#FFFFFF" : "none";

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role="img"
      aria-label="Central de Carnes"
    >
      <circle cx="32" cy="32" r="30" fill={bg} stroke={bgStroke} strokeWidth={variant === "white" ? 2 : 0} />
      <circle cx="32" cy="32" r="30" stroke={ring} strokeWidth="2" />
      <g stroke={line} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M14 24c-2.5-1-4-3.4-3.6-6.2 3-.6 5.4.6 6.8 2.8" />
        <path d="M50 24c2.5-1 4-3.4 3.6-6.2-3-.6-5.4.6-6.8 2.8" />
        <path d="M20 26c0-4.4 3.2-8 8-9.4 2.6-.8 5.4-.8 8 0 4.8 1.4 8 5 8 9.4v6c0 8-5.8 15-12 15.6h-.2c-6.2-.6-12-7.6-12-15.6z" />
        <circle cx="26.5" cy="27.5" r="1.4" fill={line} stroke="none" />
        <circle cx="37.5" cy="27.5" r="1.4" fill={line} stroke="none" />
        <path d="M29 35c1.8 1.2 4.2 1.2 6 0" />
        <path d="M32 30v3.2" />
      </g>
    </svg>
  );
}
