import React from 'react';

interface GeometryDiagramProps {
  diagramId: string;
}

export const GeometryDiagram: React.FC<GeometryDiagramProps> = ({ diagramId }) => {
  switch (diagramId) {
    case 'u4-b-4':
      return (
        <svg viewBox="0 0 280 180" className="w-full max-w-[280px] h-auto mx-auto" role="img" aria-label="Triangle PQR with ST parallel to QR">
          <polygon points="140,20 40,155 240,155" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="100" y1="74" x2="180" y2="74" stroke="#6366F1" strokeWidth="2.5" />
          <text x="140" y="14" textAnchor="middle" className="text-[13px] font-semibold fill-slate-800">P</text>
          <text x="28" y="162" textAnchor="middle" className="text-[13px] font-semibold fill-slate-800">Q</text>
          <text x="252" y="162" textAnchor="middle" className="text-[13px] font-semibold fill-slate-800">R</text>
          <text x="86" y="76" textAnchor="middle" className="text-[13px] font-semibold fill-indigo-700">S</text>
          <text x="194" y="76" textAnchor="middle" className="text-[13px] font-semibold fill-indigo-700">T</text>
          <text x="103" y="47" textAnchor="end" className="text-[11px] font-medium fill-slate-600">2 cm</text>
          <text x="58" y="122" textAnchor="end" className="text-[11px] font-medium fill-slate-600">3 cm</text>
          <text x="140" y="172" textAnchor="middle" className="text-[11px] font-medium fill-slate-500">ST ∥ QR</text>
        </svg>
      );

    case 'u4-b-8':
      return (
        <svg viewBox="0 0 280 175" className="w-full max-w-[280px] h-auto mx-auto" role="img" aria-label="Right triangle ABC with altitude AD perpendicular to BC">
          <polygon points="105,30 35,145 245,145" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="105" y1="30" x2="105" y2="145" stroke="#059669" strokeWidth="2" strokeDasharray="4 3" />
          <rect x="105" y="133" width="12" height="12" fill="none" stroke="#059669" strokeWidth="1.5" />
          <path d="M 96 45 L 106 51 L 114 40" fill="none" stroke="#7C3AED" strokeWidth="1.5" />
          <text x="105" y="20" textAnchor="middle" className="text-[13px] font-semibold fill-slate-800">A (90°)</text>
          <text x="23" y="152" textAnchor="middle" className="text-[13px] font-semibold fill-slate-800">B</text>
          <text x="105" y="164" textAnchor="middle" className="text-[13px] font-semibold fill-emerald-700">D</text>
          <text x="257" y="152" textAnchor="middle" className="text-[13px] font-semibold fill-slate-800">C</text>
        </svg>
      );

    case 'u4-b-10':
      return (
        <svg viewBox="0 0 280 175" className="w-full max-w-[280px] h-auto mx-auto" role="img" aria-label="Triangle PQR with right triangle PAQ">
          <polygon points="235,28 35,145 235,145" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="235,28 188,68 235,145" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" strokeLinejoin="round" />
          <text x="245" y="28" textAnchor="start" className="text-[13px] font-semibold fill-slate-800">P</text>
          <text x="245" y="150" textAnchor="start" className="text-[13px] font-semibold fill-slate-800">Q</text>
          <text x="24" y="150" textAnchor="middle" className="text-[13px] font-semibold fill-slate-800">R</text>
          <text x="174" y="68" textAnchor="end" className="text-[13px] font-semibold fill-amber-800">A (90°)</text>
          <text x="206" y="43" textAnchor="end" className="text-[11px] font-medium fill-amber-800">6</text>
          <text x="202" y="112" textAnchor="end" className="text-[11px] font-medium fill-amber-800">8</text>
          <text x="122" y="78" textAnchor="end" className="text-[11px] font-medium fill-emerald-800">26 cm</text>
          <text x="135" y="164" textAnchor="middle" className="text-[11px] font-medium fill-emerald-800">24 cm</text>
        </svg>
      );

    case 'u4-b-14':
      return (
        <svg viewBox="0 0 280 185" className="w-full max-w-[280px] h-auto mx-auto" role="img" aria-label="Circle with tangents CP, CQ and ARB">
          <circle cx="95" cy="92" r="52" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.5" />
          <circle cx="95" cy="92" r="3" fill="#1E293B" />
          <line x1="95" y1="40" x2="245" y2="92" stroke="#4F46E5" strokeWidth="2" />
          <line x1="95" y1="144" x2="245" y2="92" stroke="#4F46E5" strokeWidth="2" />
          <line x1="147" y1="58" x2="147" y2="126" stroke="#EA580C" strokeWidth="2.5" />
          <circle cx="147" cy="92" r="3" fill="#EA580C" />
          <text x="84" y="96" textAnchor="end" className="text-[12px] font-semibold fill-slate-800">O</text>
          <text x="95" y="30" textAnchor="middle" className="text-[12px] font-semibold fill-slate-800">P</text>
          <text x="95" y="162" textAnchor="middle" className="text-[12px] font-semibold fill-slate-800">Q</text>
          <text x="255" y="96" textAnchor="start" className="text-[12px] font-semibold fill-slate-800">C</text>
          <text x="152" y="54" textAnchor="start" className="text-[12px] font-semibold fill-orange-700">A</text>
          <text x="155" y="96" textAnchor="start" className="text-[12px] font-semibold fill-orange-700">R</text>
          <text x="152" y="140" textAnchor="start" className="text-[12px] font-semibold fill-orange-700">B</text>
        </svg>
      );

    case 'u4-b-15':
      return (
        <svg viewBox="0 0 260 185" className="w-full max-w-[260px] h-auto mx-auto" role="img" aria-label="Circle with tangent PR at P and angle RPQ = 60 degrees">
          <circle cx="115" cy="100" r="54" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" />
          <circle cx="115" cy="100" r="3" fill="#1E293B" />
          <line x1="115" y1="46" x2="225" y2="46" stroke="#4F46E5" strokeWidth="2.2" />
          <line x1="115" y1="100" x2="115" y2="46" stroke="#64748B" strokeWidth="1.8" />
          <line x1="115" y1="46" x2="162" y2="127" stroke="#0F172A" strokeWidth="2" />
          <line x1="115" y1="100" x2="162" y2="127" stroke="#64748B" strokeWidth="1.8" />
          <text x="115" y="36" textAnchor="middle" className="text-[12px] font-semibold fill-slate-800">P</text>
          <text x="233" y="50" textAnchor="start" className="text-[12px] font-semibold fill-indigo-700">R</text>
          <text x="104" y="104" textAnchor="end" className="text-[12px] font-semibold fill-slate-800">O</text>
          <text x="172" y="138" textAnchor="start" className="text-[12px] font-semibold fill-slate-800">Q</text>
          <text x="148" y="65" textAnchor="start" className="text-[11px] font-semibold fill-indigo-700">60°</text>
        </svg>
      );

    default:
      return null;
  }
};
