import React from "react";
import { Navigation } from "lucide-react";
import { Card, CardContent } from "./UI.jsx";
import { cn } from "../utils/confidence.js";
import { journeyTone } from "../utils/journey.js";

export default function JourneyPlanner({ origin, setOrigin, departureTime, setDepartureTime, selectedBeach, topBeach }) {
  const selectedJourney = selectedBeach.journey;
  const topJourney = topBeach.journey;
  return (
    <Card className="bg-white/85">
      <CardContent>
        <div className="mb-3 flex items-center gap-2 font-semibold text-slate-800"><Navigation className="h-4 w-4" /> Journey mode</div>
        <p className="mb-3 text-sm leading-6 text-slate-500">Add a leaving time and CoastWindow estimates whether each beach still fits the recommended family window once driving, parking, unloading and walking are included.</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <label className="block"><span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Leaving from</span><input value={origin} onChange={(event) => setOrigin(event.target.value)} className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-sky-200 transition focus:ring-4" placeholder="Chelmsford" /></label>
          <label className="block"><span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Leave at</span><input type="time" value={departureTime} onChange={(event) => setDepartureTime(event.target.value)} className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-sky-200 transition focus:ring-4" /></label>
        </div>
        <div className="mt-4 rounded-2xl bg-slate-950 p-4 text-white">
          <div className="text-xs uppercase tracking-wide text-slate-400">Best journey fit</div>
          <div className="mt-1 text-xl font-bold">{topBeach.name}</div>
          <div className="mt-2 grid grid-cols-2 gap-2 text-sm"><div className="rounded-2xl bg-white/10 p-3"><div className="text-xs text-slate-400">Arrive beach</div><div className="text-lg font-bold">{topJourney.arriveBeach}</div></div><div className="rounded-2xl bg-white/10 p-3"><div className="text-xs text-slate-400">Parking walk</div><div className="text-lg font-bold">{topJourney.parkingWalk} mins</div></div></div>
          <div className={cn("mt-3 rounded-full border px-3 py-1.5 text-xs font-bold", journeyTone(topJourney.tone))}>{topJourney.status}</div>
        </div>
        {selectedJourney && <div className="mt-3 rounded-2xl bg-sky-50 p-3 ring-1 ring-sky-100"><div className="flex items-center justify-between gap-3"><div className="text-sm font-semibold text-sky-950">Selected beach journey</div><span className={cn("rounded-full border px-2 py-1 text-xs font-bold", journeyTone(selectedJourney.tone))}>{selectedJourney.status}</span></div><div className="mt-2 grid grid-cols-3 gap-2 text-center text-xs text-slate-600"><div className="rounded-xl bg-white p-2 ring-1 ring-sky-100"><div className="font-semibold text-slate-900">{selectedBeach.driveMinutes} mins</div><div>drive</div></div><div className="rounded-xl bg-white p-2 ring-1 ring-sky-100"><div className="font-semibold text-slate-900">{selectedJourney.parkingWalk} mins</div><div>walk</div></div><div className="rounded-xl bg-white p-2 ring-1 ring-sky-100"><div className="font-semibold text-slate-900">{selectedJourney.arriveBeach}</div><div>arrive</div></div></div><p className="mt-2 text-sm leading-6 text-sky-950">{selectedJourney.detail}</p></div>}
      </CardContent>
    </Card>
  );
}
