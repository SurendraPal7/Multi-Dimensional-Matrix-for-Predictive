export interface Metrics {
  incumbency: number;
  partyStrength: number;
  pastWork: number;
  personalBase: number;
  digitalSentiment: number;
}

export type MetricKey = keyof Metrics;

export interface Candidate {
  id: string;
  name: string;
  metrics: Metrics;
  score: number;
  pow: number; // Probability of Win
  color: string;
}

export const METRIC_LABELS: Record<MetricKey, string> = {
  incumbency: "Incumbency",
  partyStrength: "Party Strength",
  pastWork: "Past Work",
  personalBase: "Personal Base",
  digitalSentiment: "Digital Sentiment",
};

export const METRIC_DESCRIPTIONS: Record<MetricKey, string> = {
  incumbency: "Performance and influence as a sitting official.",
  partyStrength: "Backing and organizational power of the political party.",
  pastWork: "Track record of public service and achievements.",
  personalBase: "Direct following and grassroots popularity.",
  digitalSentiment: "Public perception across social media and digital platforms.",
};
