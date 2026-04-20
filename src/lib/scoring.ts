import { Candidate, Metrics } from "@/types/candidate";

export const WEIGHTS = {
  incumbency: 0.2,
  partyStrength: 0.25,
  pastWork: 0.2,
  personalBase: 0.2,
  digitalSentiment: 0.15,
};

export const calculateCandidateScore = (metrics: Metrics): number => {
  return (
    metrics.incumbency * WEIGHTS.incumbency +
    metrics.partyStrength * WEIGHTS.partyStrength +
    metrics.pastWork * WEIGHTS.pastWork +
    metrics.personalBase * WEIGHTS.personalBase +
    metrics.digitalSentiment * WEIGHTS.digitalSentiment
  );
};

export function getConfidenceLevel(score: number) {
  if (score >= 8) return { label: "High", color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20" };
  if (score >= 5) return { label: "Medium", color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20" };
  return { label: "Low", color: "text-rose-500", bg: "bg-rose-500/10", border: "border-rose-500/20" };
}

export function rankCandidates(candidates: Candidate[]): Candidate[] {
  const totalScore = candidates.reduce((sum, c) => sum + c.score, 0);
  
  return candidates
    .map((c) => ({
      ...c,
      pow: totalScore > 0 ? (c.score / totalScore) * 100 : 0,
    }))
    .sort((a, b) => b.score - a.score);
}
