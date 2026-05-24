export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function confidenceTone(confidence) {
  return {
    verified: "bg-emerald-100 text-emerald-800 border-emerald-200",
    official: "bg-emerald-100 text-emerald-800 border-emerald-200",
    estimated: "bg-blue-100 text-blue-800 border-blue-200",
    community: "bg-amber-100 text-amber-800 border-amber-200",
    unknown: "bg-slate-100 text-slate-600 border-slate-200",
    review: "bg-violet-100 text-violet-800 border-violet-200",
  }[confidence] || "bg-slate-100 text-slate-600 border-slate-200";
}

export function confidenceLabel(confidence) {
  return {
    verified: "Verified",
    official: "Official",
    estimated: "Estimated",
    community: "Community",
    unknown: "Unknown",
    review: "Needs review",
  }[confidence] || confidence || "Unknown";
}
