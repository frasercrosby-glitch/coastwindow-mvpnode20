import React from "react";
import { ShieldCheck } from "lucide-react";
import { Card, CardContent, ConfidenceBadge } from "./UI.jsx";

export default function DataConfidencePanel({ beach }) {
  const entries = [
    { label: "Tide and sand window", ...beach.dataSources.tide },
    { label: "Weather and wind", ...beach.dataSources.weather },
    { label: "Facilities", ...beach.dataSources.facilities },
    { label: "Access notes", ...beach.dataSources.access },
  ];

  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <ShieldCheck className="h-4 w-4" /> Data confidence
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          CoastWindow shows the confidence behind each recommendation. Estimated and community data can still be useful, but should not be confused with verified or official information.
        </p>
        <div className="mt-4 space-y-2">
          {entries.map((entry) => (
            <div key={entry.label} className="rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-sm font-semibold text-slate-800">{entry.label}</div>
                <ConfidenceBadge confidence={entry.confidence} />
              </div>
              <div className="mt-2 grid gap-2 text-xs text-slate-600 sm:grid-cols-2">
                <div><span className="font-semibold text-slate-700">Source:</span> {entry.source}</div>
                <div><span className="font-semibold text-slate-700">Last checked:</span> {entry.lastChecked}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
