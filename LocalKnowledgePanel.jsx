import React from "react";
import { motion } from "framer-motion";
import { Car, ChevronRight, Clock, Navigation } from "lucide-react";
import { cn } from "../utils/confidence.js";
import { journeyTone } from "../utils/journey.js";
import { scoreTone } from "../utils/scoring.js";

export default function BeachCard({ beach, score, selected, onClick }) {
  const journey = beach.journey;
  return (
    <motion.button layout onClick={onClick} className={cn("w-full rounded-3xl border p-3 text-left transition", selected ? "border-sky-300 bg-white shadow-lg" : "border-slate-200 bg-white/80 shadow-sm hover:bg-white")}>
      <div className={cn("mb-3 h-24 rounded-2xl bg-gradient-to-br", beach.imageTone)}>
        <div className="flex h-full items-end justify-between p-3">
          <div className="rounded-full bg-white/75 px-2.5 py-1 text-xs font-medium text-slate-700 backdrop-blur">{beach.area}</div>
          <div className={cn("rounded-full border px-2.5 py-1 text-xs font-semibold", scoreTone(score))}>{score}</div>
        </div>
      </div>
      <div className="flex items-start justify-between gap-3"><div><h3 className="font-semibold text-slate-900">{beach.name}</h3><p className="mt-1 text-sm text-slate-500">{beach.familyLabel}</p></div><ChevronRight className="mt-1 h-4 w-4 text-slate-400" /></div>
      <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-1"><Clock className="h-3 w-3" />{beach.bestWindow}</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-1"><Car className="h-3 w-3" />{beach.distance}</span>
        {journey && <span className={cn("inline-flex items-center gap-1 rounded-full border px-2 py-1 font-semibold", journeyTone(journey.tone))}><Navigation className="h-3 w-3" /> Arrive {journey.arriveBeach}</span>}
      </div>
    </motion.button>
  );
}
