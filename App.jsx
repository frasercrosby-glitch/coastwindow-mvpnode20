import { facilityLocations } from "../data/facilities.js";
import { defaultWeights, weightConfig } from "../data/beaches.js";

export function getClosestDistance(beachId, type) {
  const locations = facilityLocations[beachId] || [];
  const matches = locations.filter((location) => location.type === type);
  if (!matches.length) return null;
  return Math.min(...matches.map((location) => location.distanceM));
}

export function distanceScore(distanceM, excellent = 75, poor = 600) {
  if (distanceM === null || distanceM === undefined) return null;
  if (distanceM <= excellent) return 100;
  if (distanceM >= poor) return 20;
  return Math.round(100 - ((distanceM - excellent) / (poor - excellent)) * 80);
}

export function getAttributeScore(beach, key) {
  const distanceType = {
    toilets: "toilet",
    disabledAccess: "accessibleRoute",
    fossils: "fossils",
    parking: "parking",
    cafes: "cafe",
    lifeguard: "lifeguard",
  }[key];

  if (distanceType) {
    const distance = getClosestDistance(beach.id, distanceType);
    const proximityScore = distanceScore(distance, key === "parking" ? 120 : 75, key === "parking" ? 700 : 600);
    if (proximityScore !== null) {
      const qualityScore = beach.attributes[key] || 0;
      return Math.round(proximityScore * 0.62 + qualityScore * 0.38);
    }
  }

  return beach.attributes[key] || 0;
}

export function calculateWeightedScore(beach, weights) {
  const entries = Object.entries(weights);
  const totalWeight = entries.reduce((sum, [, value]) => sum + Number(value), 0) || 1;
  const weightedAttributes = entries.reduce((sum, [key, value]) => sum + getAttributeScore(beach, key) * Number(value), 0);
  const preferenceScore = weightedAttributes / totalWeight;
  const blendedScore = preferenceScore * 0.78 + beach.baseScore * 0.22;
  return Math.max(20, Math.min(98, Math.round(blendedScore)));
}

export function scoreBreakdown(beach, weights) {
  return weightConfig
    .map((item) => ({
      ...item,
      importance: Number(weights[item.key]),
      beachScore: getAttributeScore(beach, item.key),
      contribution: Number(weights[item.key]) * getAttributeScore(beach, item.key),
    }))
    .filter((item) => item.importance > 0)
    .sort((a, b) => b.contribution - a.contribution)
    .slice(0, 3);
}

export function scoreLabel(score) {
  if (score >= 85) return "Strong family window";
  if (score >= 72) return "Good option";
  if (score >= 58) return "Possible, with caveats";
  return "Not ideal today";
}

export function scoreTone(score) {
  if (score >= 85) return "bg-emerald-100 text-emerald-800 border-emerald-200";
  if (score >= 72) return "bg-blue-100 text-blue-800 border-blue-200";
  if (score >= 58) return "bg-amber-100 text-amber-800 border-amber-200";
  return "bg-rose-100 text-rose-800 border-rose-200";
}

export function analysePreferenceText(text) {
  const lower = text.toLowerCase();
  const next = { ...defaultWeights };
  const notes = [];

  const boost = (key, value, note) => {
    next[key] = Math.max(next[key], value);
    if (!notes.includes(note)) notes.push(note);
  };

  if (/toilet|loo|bathroom|wc|potty|urgent|accident/.test(lower)) boost("toilets", 10, "Toilets are treated as critical.");
  if (/disabled|wheelchair|accessible|accessibility|mobility|buggy|pushchair|pram|step free|step-free|sensory/.test(lower)) boost("disabledAccess", 10, "Access and ease of movement are heavily weighted.");
  if (/fossil|rockpool|rock pool|shell|crab|explor|dinosaurs|geology/.test(lower)) boost("fossils", 10, "Fossils and exploring are treated as a major part of the day.");
  if (/parking|car park|park close|easy to park|arrival|carry|bags/.test(lower)) boost("parking", 9, "Parking and arrival stress are weighted strongly.");
  if (/cafe|café|coffee|lunch|ice cream|chips|food|snack/.test(lower)) boost("cafes", 8, "Nearby cafés and food options are prioritised.");
  if (/lifeguard|swim|swimming|paddle|water safety|flags/.test(lower)) boost("lifeguard", 9, "Lifeguard preference is increased, while safety advice remains separate.");
  if (/near|close|short drive|not too far|quick|local|nearby/.test(lower)) boost("shortDrive", 9, "Shorter journeys are prioritised.");
  if (/wind|windy|calm|cold|rain|weather|warm|breezy/.test(lower)) boost("calmWeather", 9, "Calmer weather is weighted more strongly.");
  if (/sand|space|tide|low tide|high tide|beach space|castle|sandcastle/.test(lower)) boost("sandSpace", 9, "Sand exposure and beach space are prioritised.");

  if (notes.length === 0 && text.trim()) notes.push("The text was noted, but this prototype only recognises a small set of sample preference words.");
  if (!text.trim()) notes.push("Add a plain English preference, then press Analyse preferences.");
  return { weights: next, notes };
}
