import React from 'react';

interface BrandLogoProps {
  size?: number;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 36, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`select-none ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Clean Light Monogram Tile */}
      <rect
        width="100"
        height="100"
        rx="24"
        fill="#0f172a"
        stroke="#e2e8f0"
        strokeWidth="2"
      />

      {/* Stylized 'N' Path in Crisp White */}
      <path
        d="M 28 72 L 28 28 L 60 72 L 60 28"
        stroke="#ffffff"
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Stylized 'K' Accent Branch */}
      <path
        d="M 64 46 L 76 30 M 64 54 L 76 72"
        stroke="#94a3b8"
        strokeWidth="6.5"
        strokeLinecap="round"
      />

      {/* Verified Signal Emerald Dot */}
      <circle cx="76" cy="30" r="4" fill="#10b981" />
    </svg>
  );
};
