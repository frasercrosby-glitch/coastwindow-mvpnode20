import React from "react";
import { cn, confidenceLabel, confidenceTone } from "../utils/confidence.js";

export function Card({ className = "", children }) {
  return <div className={cn("rounded-3xl border border-slate-200 bg-white shadow-sm", className)}>{children}</div>;
}

export function CardContent({ className = "", children }) {
  return <div className={cn("p-4", className)}>{children}</div>;
}

export function Button({ variant = "default", size = "md", className = "", children, ...props }) {
  const variantClasses = variant === "outline"
    ? "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
    : "border border-slate-900 bg-slate-900 text-white hover:bg-slate-800";
  const sizeClasses = size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm";
  return <button className={cn("inline-flex items-center justify-center rounded-full font-semibold transition", variantClasses, sizeClasses, className)} {...props}>{children}</button>;
}

export function ConfidenceBadge({ confidence }) {
  return <span className={cn("rounded-full border px-2 py-1 text-[10px] font-bold uppercase tracking-wide", confidenceTone(confidence))}>{confidenceLabel(confidence)}</span>;
}

export function SourceMeta({ source, lastChecked, confidence }) {
  return (
    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
      <ConfidenceBadge confidence={confidence} />
      <span>Source: {source}</span>
      <span>Last checked: {lastChecked}</span>
    </div>
  );
}
