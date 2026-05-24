import React from "react";
import { Info } from "lucide-react";
import { Button, Card, CardContent, ConfidenceBadge } from "./UI.jsx";

export default function LocalKnowledgePanel({ beach, reports, note, setNote, category, setCategory, season, setSeason, onSubmit, onHelpful }) {
  const beachReports = reports.filter((report) => report.beachId === beach.id);
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700"><Info className="h-4 w-4" /> Local knowledge</div>
        <p className="mt-3 text-sm leading-6 text-slate-600">Local users can add practical details that official datasets may miss, such as seasonal toilets, awkward access, parking quirks or café opening patterns. Notes are shown separately from verified data.</p>
        <div className="mt-4 space-y-2">
          {beachReports.length > 0 ? beachReports.map((report) => (
            <div key={report.id} className="rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-2"><span className="rounded-full bg-white px-2 py-1 text-xs font-bold text-slate-700 ring-1 ring-slate-200">{report.category}</span><span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-bold text-amber-800">{report.season}</span><span className="rounded-full bg-sky-100 px-2 py-1 text-xs font-bold text-sky-800">{report.status}</span><ConfidenceBadge confidence={report.confidence || "community"} /></div>
                <button onClick={() => onHelpful(report.id)} className="rounded-full bg-white px-2 py-1 text-xs font-bold text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50">Helpful · {report.helpful}</button>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-700">{report.note}</p>
              <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-500"><span>Source: {report.source || "Local user report"}</span><span>Last checked: {report.lastChecked || "Pending review"}</span></div>
            </div>
          )) : <div className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-500 ring-1 ring-slate-200">No local notes yet for this beach.</div>}
        </div>
        <div className="mt-4 rounded-2xl bg-sky-50 p-3 ring-1 ring-sky-100">
          <div className="text-sm font-semibold text-sky-950">Add a local note</div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <label className="block"><span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Category</span><select value={category} onChange={(event) => setCategory(event.target.value)} className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-sky-200 transition focus:ring-4"><option>Toilets</option><option>Access</option><option>Parking</option><option>Cafés</option><option>Fossils</option><option>Crowds</option><option>Safety</option><option>Other</option></select></label>
            <label className="block"><span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">When does it apply?</span><input value={season} onChange={(event) => setSeason(event.target.value)} className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-sky-200 transition focus:ring-4" placeholder="e.g. summer only, weekends, low tide" /></label>
          </div>
          <textarea value={note} onChange={(event) => setNote(event.target.value)} className="mt-3 min-h-[90px] w-full resize-none rounded-2xl border border-slate-200 bg-white p-3 text-sm leading-6 text-slate-700 outline-none ring-sky-200 transition focus:ring-4" placeholder="Example: The toilets near the beach are usually closed outside the main summer season, so check before setting off." />
          <div className="mt-3 flex flex-wrap items-center gap-2"><Button onClick={onSubmit}>Add local note</Button><span className="rounded-full bg-white px-3 py-2 text-xs text-slate-500 ring-1 ring-sky-100">Marked as community input until reviewed</span></div>
        </div>
      </CardContent>
    </Card>
  );
}
