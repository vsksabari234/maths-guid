import React from 'react';

export const HeroMathsIllustration: React.FC = () => (
  <svg
    viewBox="0 0 460 360"
    className="w-full h-auto max-w-[460px] mx-auto select-none"
    role="img"
    aria-label="Pastel geometric mathematics illustration featuring coordinate axes, parabola, triangle, and compass geometry"
  >
    {/* Soft pastel background shapes */}
    <circle cx="240" cy="180" r="145" fill="#EFF6FF" />
    <circle cx="330" cy="110" r="68" fill="#F5F3FF" />
    <circle cx="135" cy="245" r="56" fill="#ECFDF5" />

    {/* Main white architectural card */}
    <rect x="65" y="45" width="330" height="255" rx="24" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />

    {/* Subtle coordinate grid */}
    <g stroke="#F1F5F9" strokeWidth="1">
      <line x1="105" y1="80" x2="105" y2="260" />
      <line x1="150" y1="80" x2="150" y2="260" />
      <line x1="195" y1="80" x2="195" y2="260" />
      <line x1="240" y1="80" x2="240" y2="260" />
      <line x1="285" y1="80" x2="285" y2="260" />
      <line x1="330" y1="80" x2="330" y2="260" />
      <line x1="90" y1="110" x2="365" y2="110" />
      <line x1="90" y1="155" x2="365" y2="155" />
      <line x1="90" y1="200" x2="365" y2="200" />
      <line x1="90" y1="245" x2="365" y2="245" />
    </g>

    {/* Axes */}
    <line x1="95" y1="225" x2="360" y2="225" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
    <line x1="175" y1="75" x2="175" y2="265" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />

    {/* Smooth quadratic parabola */}
    <path
      d="M 105 95 Q 175 275 245 95"
      fill="none"
      stroke="#6366F1"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    <circle cx="175" cy="185" r="5" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="2" />
    <circle cx="136" cy="154" r="4.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
    <circle cx="214" cy="154" r="4.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />

    {/* Right-angled triangle in pastel peach */}
    <polygon
      points="250,225 345,225 345,140"
      fill="#FFF7ED"
      stroke="#F97316"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <rect x="333" y="213" width="12" height="12" fill="none" stroke="#F97316" strokeWidth="1.5" />
    <path d="M 276 225 A 26 26 0 0 0 269 207" fill="none" stroke="#EA580C" strokeWidth="2" />
    <text x="282" y="218" className="text-[12px] font-semibold italic fill-orange-700">θ</text>

    {/* Floating formula tiles */}
    <g transform="translate(38, 72)">
      <rect width="84" height="44" rx="12" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1.2" />
      <text x="42" y="27" textAnchor="middle" className="text-[13px] font-semibold fill-emerald-800">a² + b² = c²</text>
    </g>

    <g transform="translate(310, 58)">
      <rect width="98" height="44" rx="12" fill="#F5F3FF" stroke="#DDD6FE" strokeWidth="1.2" />
      <text x="49" y="27" textAnchor="middle" className="text-[13px] font-semibold fill-violet-800">sin²θ + cos²θ = 1</text>
    </g>

    <g transform="translate(278, 256)">
      <rect width="112" height="44" rx="12" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.2" />
      <text x="56" y="27" textAnchor="middle" className="text-[13px] font-semibold fill-blue-800">y = f(x)</text>
    </g>

    {/* Clean geometric compass accent */}
    <g transform="translate(68, 260)">
      <rect width="96" height="42" rx="12" fill="#FFF7ED" stroke="#FED7AA" strokeWidth="1.2" />
      <text x="48" y="26" textAnchor="middle" className="text-[13px] font-semibold fill-orange-800">V = ⅓πr²h</text>
    </g>
  </svg>
);

export const BrandSparkMark: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <rect x="2" y="2" width="28" height="28" rx="9" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="1.5" />
    <path
      d="M16 6.5L18.4 13.6L25.5 16L18.4 18.4L16 25.5L13.6 18.4L6.5 16L13.6 13.6L16 6.5Z"
      fill="#4F46E5"
    />
  </svg>
);
