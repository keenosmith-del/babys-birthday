import { useId } from "react";

export default function KeyIllustration() {
  const id = useId();

  const metalId = `${id}-silver`;

  return (
    <svg
      className="constellation-key-svg"
      viewBox="0 0 240 210"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="A little brushed silver key"
    >
      <defs>
        <linearGradient id={metalId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E4E5E7" />

          <stop offset="45%" stopColor="#B9BDC3" />

          <stop offset="100%" stopColor="#858990" />
        </linearGradient>
      </defs>

      <g transform="translate(120 96) rotate(-35)">
        {/* Circular handle */}

        <circle
          cy="-44"
          r="27"
          stroke={`url(#${metalId})`}
          strokeWidth="10"
          fill="none"
        />

        <circle
          cy="-44"
          r="21"
          stroke="#F5F5F7"
          strokeOpacity="0.3"
          strokeWidth="1"
          fill="none"
        />

        {/* Key shaft */}

        <rect
          x="-5"
          y="-16"
          width="10"
          height="90"
          rx="4"
          fill={`url(#${metalId})`}
        />

        {/* Key teeth */}

        <path
          d="
            M3 48 H23 V59 H3
            M3 66 H17 V75 H3
            Z
          "
          fill={`url(#${metalId})`}
        />

        {/* Brushed metal highlight */}

        <path
          d="M-2 -8 V65"
          stroke="#E4E5E7"
          strokeOpacity="0.7"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
