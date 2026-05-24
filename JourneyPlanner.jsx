import React from "react";
import { Accessibility, Car, Coffee, ParkingCircle, ShieldCheck, Shell, Toilet, Umbrella, Waves } from "lucide-react";

const iconMap = { Toilet, Accessibility, Shell, ParkingCircle, Coffee, ShieldCheck, Car, Umbrella, Waves };

export function WeightSlider({ item, value, onChange }) {
  const Icon = iconMap[item.icon] || Waves;
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="mb-2 flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-sky-50 p-1.5 text-sky-700"><Icon className="h-4 w-4" /></span>
          <div><div className="text-sm font-semibold text-slate-800">{item.label}</div><div className="text-xs leading-5 text-slate-500">{item.hint}</div></div>
        </div>
        <div className="rounded-full bg-slate-100 px-2 py-1 text-xs font-bold text-slate-700">{value}</div>
      </div>
      <input type="range" min="0" max="10" value={value} onChange={(event) => onChange(Number(event.target.value))} className="w-full accent-sky-600" />
      <div className="mt-1 flex justify-between text-[10px] text-slate-400"><span>Not important</span><span>Essential</span></div>
    </div>
  );
}

export function FacilityPill({ active, icon: Icon, label }) {
  return (
    <div className={active ? "flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-700" : "flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs text-slate-400 line-through"}>
      <Icon className="h-3.5 w-3.5" /> {label}
    </div>
  );
}
