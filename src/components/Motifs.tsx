import React from "react";

export function StarBurst({
  className = "w-4 h-4",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 1.5L13.9 9.1L21.5 11L13.9 12.9L12 20.5L10.1 12.9L2.5 11L10.1 9.1L12 1.5Z"
        fill={color}
      />
    </svg>
  );
}

export function RibbonBow({
  className = "w-7 h-5",
  color = "#9B243D",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18.5 13.5C14 8 6.5 5.5 4 9.5C1.5 13.5 6.5 18.5 18.5 14.5"
        stroke={color}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.5 13.5C26 8 33.5 5.5 36 9.5C38.5 13.5 33.5 18.5 21.5 14.5"
        stroke={color}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.5 15.5L12 25M21.5 15.5L28 25"
        stroke={color}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="20" cy="14" r="2.4" fill={color} />
    </svg>
  );
}

export function PetalFlower({
  className = "w-5 h-5",
  color = "#F2C9D0",
  centerColor = "#E9C96C",
}: {
  className?: string;
  color?: string;
  centerColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="16" cy="7.5" r="4.5" fill={color} />
      <circle cx="24" cy="13.5" r="4.5" fill={color} />
      <circle cx="21" cy="23" r="4.5" fill={color} />
      <circle cx="11" cy="23" r="4.5" fill={color} />
      <circle cx="8" cy="13.5" r="4.5" fill={color} />
      <circle cx="16" cy="16" r="4" fill={centerColor} />
    </svg>
  );
}

export function StitchDivider({ className = "w-full" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 border-t border-dashed border-[#6B4036]/25" />
      <StarBurst className="w-3.5 h-3.5 text-[#9B243D]" />
      <div className="h-px flex-1 border-t border-dashed border-[#6B4036]/25" />
    </div>
  );
}
