import React from "react";
import { Waves } from "lucide-react";
import { ConfidenceBadge, SourceMeta } from "./UI.jsx";

export default function TideCurve({ tide, sourceMeta }) {
  const max = Math.max(...tide.map((point) => point.height));
  const min = Math.min(...tide.map((point) => point.height));
  const range = max - min || 1;
  const points = tide.map((point, index) => {
    const x = (index / (tide.length - 1)) * 100;
    const y = 86 - ((point.height - min) / range) * 68;
    return `${x},${y}`;
  }).join(" ");

  return (
    <div className="rounded-2xl bg-white/80 p-4 shadow-sm ring-1 ring-slate-200">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700"><Waves className="h-4 w-4" /> Tide shape</div>
        <ConfidenceBadge confidence={sourceMeta?.confidence || "estimated"} />
      </div>
      <svg viewBox="0 0 100 100" className="h-32 w-full overflow-visible">
        <defs>
          <linearGradient id="waterFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.03" />
          </linearGradient>
        </defs>
        <polyline points={points} fill="none" stroke="currentColor" strokeWidth="3" className="text-sky-600" strokeLinecap="round" strokeLinejoin="round" />
        <polygon points={`0,100 ${points} 100,100`} fill="url(#waterFill)" className="text-sky-500" />
      </svg>
      <div className="mt-2 grid grid-cols-6 gap-1 text-center text-[10px] text-slate-500">
        {tide.map((point) => <div key={point.time}><div>{point.time}</div><div className="font-medium text-slate-700">{point.height}m</div></div>)}
      </div>
      {sourceMeta && <SourceMeta {...sourceMeta} />}
    </div>
  );
}
