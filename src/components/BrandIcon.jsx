import React from "react";

const BrandIcon = ({ className = "w-9 h-9", title = "FoodFly" }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label={title}
  >
    <defs>
      <linearGradient id="foodfly-badge-grad" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#fbbf24" />
        <stop offset="50%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#ea580c" />
      </linearGradient>
    </defs>

    {/* Rounded gradient badge */}
    <rect width="64" height="64" rx="16" fill="url(#foodfly-badge-grad)" />
    <rect
      x="1.5"
      y="1.5"
      width="61"
      height="61"
      rx="14.5"
      stroke="rgba(255,255,255,0.28)"
      strokeWidth="1.5"
    />

    {/* Motion / flight streaks */}
    <line
      x1="10"
      y1="29"
      x2="17"
      y2="29"
      stroke="#ffffff"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeOpacity="0.9"
    />
    <line
      x1="7"
      y1="35.5"
      x2="14"
      y2="35.5"
      stroke="#ffffff"
      strokeWidth="3"
      strokeLinecap="round"
      strokeOpacity="0.6"
    />

    {/* Cloche top knob */}
    <circle cx="36" cy="19.5" r="3.4" fill="#ffffff" />

    {/* Cloche dome */}
    <path d="M20 39C20 30.1634 27.1634 23 36 23C44.8366 23 52 30.1634 52 39H20Z" fill="#ffffff" />

    {/* Subtle glossy highlight inside dome */}
    <path
      d="M25.5 34.5C26.7 30.8 29.4 28.2 33 27.2"
      stroke="#f59e0b"
      strokeWidth="2.4"
      strokeLinecap="round"
    />

    {/* Platter base */}
    <rect x="16" y="42" width="40" height="4.8" rx="2.4" fill="#ffffff" />
  </svg>
);

export default BrandIcon;
