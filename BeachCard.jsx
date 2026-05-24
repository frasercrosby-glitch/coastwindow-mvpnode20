import React, { useState } from "react";
import { Accessibility, Coffee, Layers, LocateFixed, MapPin, Minus, ParkingCircle, Plus, Route, ShieldCheck, Shell, Toilet, Waves } from "lucide-react";
import { facilityLocations } from "../data/facilities.js";
import { getClosestDistance } from "../utils/scoring.js";
import { walkingMinutes, proximityLabel } from "../utils/journey.js";
import { cn } from "../utils/confidence.js";
import { Button, SourceMeta } from "./UI.jsx";

function markerTone(type) {
  return {
    beach: "border-sky-300 bg-sky-700 text-white",
    toilet: "border-emerald-200 bg-emerald-50 text-emerald-800",
    cafe: "border-orange-200 bg-orange-50 text-orange-800",
    parking: "border-slate-300 bg-slate-50 text-slate-800",
    accessibleRoute: "border-violet-200 bg-violet-50 text-violet-800",
    fossils: "border-amber-200 bg-amber-50 text-amber-800",
    lifeguard: "border-red-200 bg-red-50 text-red-800",
  }[type] || "border-slate-200 bg-white text-slate-800";
}

export default function FacilityMap({ beach }) {
  const locations = facilityLocations[beach.id] || [];
  const beachPoint = locations.find((location) => location.type === "beach") || { x: 50, y: 60, label: "Beach access" };
  const [selectedLocationId, setSelectedLocationId] = useState(locations.find((location) => location.type !== "beach")?.id || null);
  const [zoom, setZoom] = useState(1);
  const [activeLayers, setActiveLayers] = useState({ toilet: true, cafe: true, parking: true, accessibleRoute: true, fossils: true, lifeguard: true });
  const iconMap = { toilet: Toilet, cafe: Coffee, parking: ParkingCircle, accessibleRoute: Accessibility, fossils: Shell, lifeguard: ShieldCheck, beach: Waves };
  const layerConfig = [
    { key: "toilet", label: "Toilets", icon: Toilet }, { key: "cafe", label: "Cafés", icon: Coffee },
    { key: "parking", label: "Parking", icon: ParkingCircle }, { key: "accessibleRoute", label: "Access", icon: Accessibility },
    { key: "fossils", label: "Fossils", icon: Shell }, { key: "lifeguard", label: "Lifeguard", icon: ShieldCheck },
  ];
  const visibleLocations = locations.filter((location) => location.type === "beach" || activeLayers[location.type]);
  const selectedLocation = locations.find((location) => location.id === selectedLocationId) || locations.find((location) => location.type !== "beach");
  const SelectedIcon = selectedLocation ? iconMap[selectedLocation.type] || MapPin : MapPin;
  const closestToilet = getClosestDistance(beach.id, "toilet");
  const closestCafe = getClosestDistance(beach.id, "cafe");
  const closestParking = getClosestDistance(beach.id, "parking");

  function resetMap() {
    setZoom(1);
    setActiveLayers({ toilet: true, cafe: true, parking: true, accessibleRoute: true, fossils: true, lifeguard: true });
    setSelectedLocationId(locations.find((location) => location.type !== "beach")?.id || null);
  }

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700"><MapPin className="h-4 w-4" /> Navigable facilities map</div>
          <p className="mt-1 text-xs leading-5 text-slate-500">MVP-style map panel showing selectable facilities, route distance and walk time.</p>
          <SourceMeta {...beach.dataSources.facilities} />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setZoom((current) => Math.max(0.8, Number((current - 0.2).toFixed(1))))}><Minus className="h-3.5 w-3.5" /></Button>
          <Button variant="outline" size="sm" onClick={() => setZoom((current) => Math.min(1.8, Number((current + 0.2).toFixed(1))))}><Plus className="h-3.5 w-3.5" /></Button>
          <Button variant="outline" size="sm" onClick={resetMap}><LocateFixed className="mr-1 h-3.5 w-3.5" /> Reset</Button>
        </div>
      </div>
      <div className="mb-3 flex flex-wrap gap-2">
        {layerConfig.map((layer) => {
          const Icon = layer.icon;
          return <button key={layer.key} onClick={() => setActiveLayers((current) => ({ ...current, [layer.key]: !current[layer.key] }))} className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-semibold", activeLayers[layer.key] ? "border-sky-200 bg-sky-50 text-sky-800" : "border-slate-200 bg-slate-50 text-slate-400 line-through")}><Icon className="h-3.5 w-3.5" /> {layer.label}</button>;
        })}
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.4fr_0.9fr]">
        <div className="relative h-[390px] overflow-hidden rounded-2xl bg-gradient-to-b from-sky-100 via-amber-50 to-stone-100 ring-1 ring-slate-200">
          <div className="absolute left-4 top-4 z-20 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700">Zoom {Math.round(zoom * 100)}%</div>
          <div className="absolute inset-0 origin-center transition-transform duration-300" style={{ transform: `scale(${zoom})` }}>
            <div className="absolute left-0 right-0 top-[56%] h-20 -skew-y-3 bg-sky-200/75" />
            <div className="absolute left-0 right-0 top-[71%] h-24 -skew-y-3 bg-sky-300/80" />
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              {visibleLocations.filter((location) => location.type !== "beach").map((location) => {
                const isSelected = selectedLocation?.id === location.id;
                return <line key={`route-${location.id}`} x1={beachPoint.x} y1={beachPoint.y} x2={location.x} y2={location.y} stroke="currentColor" strokeWidth={isSelected ? "1.2" : "0.55"} strokeDasharray={isSelected ? "0" : "2 2"} className={isSelected ? "text-sky-800" : "text-slate-500/50"} />;
              })}
            </svg>
            {visibleLocations.map((location) => {
              const Icon = iconMap[location.type] || MapPin;
              const isBeach = location.type === "beach";
              const isSelected = selectedLocation?.id === location.id;
              return <button key={location.id} onClick={() => !isBeach && setSelectedLocationId(location.id)} className="absolute -translate-x-1/2 -translate-y-1/2 text-left" style={{ left: `${location.x}%`, top: `${location.y}%` }}><div className={cn("flex items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-semibold shadow-sm", markerTone(location.type), isSelected ? "scale-110 ring-4 ring-sky-200" : "hover:scale-105")}><Icon className="h-3.5 w-3.5" />{isBeach ? "Beach access" : `${location.distanceM}m`}</div></button>;
            })}
          </div>
        </div>
        <div className="space-y-3">
          <div className="rounded-2xl bg-slate-950 p-4 text-white shadow-sm">
            <div className="flex items-center gap-2 text-sm font-semibold text-sky-100"><Route className="h-4 w-4" /> Selected route</div>
            {selectedLocation && <div className="mt-3"><div className="flex items-start gap-3"><span className={cn("rounded-full border p-2", markerTone(selectedLocation.type))}><SelectedIcon className="h-4 w-4" /></span><div><div className="text-lg font-bold">{selectedLocation.label}</div><div className="mt-1 text-sm text-slate-300">{selectedLocation.note}</div><div className="mt-2 inline-flex rounded-full border border-amber-200 bg-amber-100 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-800">Community / estimated</div></div></div><div className="mt-4 grid grid-cols-2 gap-2"><div className="rounded-2xl bg-white/10 p-3"><div className="text-xs uppercase tracking-wide text-slate-400">Distance</div><div className="mt-1 text-xl font-bold">{selectedLocation.distanceM}m</div></div><div className="rounded-2xl bg-white/10 p-3"><div className="text-xs uppercase tracking-wide text-slate-400">Walk time</div><div className="mt-1 text-xl font-bold">{walkingMinutes(selectedLocation.distanceM)}</div></div></div><div className="mt-3 rounded-2xl bg-white/10 p-3 text-sm leading-6 text-slate-200">{proximityLabel(selectedLocation.distanceM)} from the selected beach access point.</div></div>}
          </div>
          <div className="grid gap-2 sm:grid-cols-3 xl:grid-cols-1">
            {[{ label: "Closest toilet", icon: Toilet, value: closestToilet }, { label: "Closest café", icon: Coffee, value: closestCafe }, { label: "Parking", icon: ParkingCircle, value: closestParking }].map((item) => { const Icon = item.icon; return <div key={item.label} className="rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-200"><div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600"><Icon className="h-3.5 w-3.5" /> {item.label}</div><div className="mt-1 text-lg font-bold text-slate-950">{item.value ? `${item.value}m` : "Unknown"}</div><div className="text-xs text-slate-500">{walkingMinutes(item.value)}</div></div>; })}
          </div>
        </div>
      </div>
      <div className="mt-4 rounded-2xl bg-white p-3 ring-1 ring-slate-200">
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700"><Layers className="h-4 w-4" /> Nearby facilities</div>
        <div className="grid gap-2 md:grid-cols-2">
          {locations.filter((location) => location.type !== "beach").map((location) => {
            const Icon = iconMap[location.type] || MapPin;
            return <button key={`list-${location.id}`} onClick={() => setSelectedLocationId(location.id)} className="flex items-start justify-between gap-3 rounded-2xl bg-white p-3 text-left ring-1 ring-slate-200 hover:bg-slate-50"><div className="flex gap-2"><span className={cn("rounded-full border p-1.5", markerTone(location.type))}><Icon className="h-4 w-4" /></span><div><div className="text-sm font-semibold text-slate-800">{location.label}</div><div className="text-xs leading-5 text-slate-500">{location.note}</div><div className="mt-1 text-xs font-medium text-slate-600">{walkingMinutes(location.distanceM)}</div></div></div><div className="shrink-0 rounded-full bg-slate-100 px-2 py-1 text-xs font-bold text-slate-700">{location.distanceM}m</div></button>;
          })}
        </div>
      </div>
    </div>
  );
}
