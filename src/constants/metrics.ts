export interface MetricItem {
  id: string;
  value: number;
  suffix: string;
  decimals: number;
  label: string;
}

export const METRICS: MetricItem[] = [
  { id: "seats", value: 20, suffix: "", decimals: 0, label: "Seats in a solo cohort" },
  { id: "hours", value: 144, suffix: "", decimals: 0, label: "Structured 3-month hours" },
  { id: "prs", value: 8, suffix: "+", decimals: 0, label: "Merged PRs to pass" },
  { id: "squads", value: 4, suffix: "", decimals: 0, label: "Engineering squads" },
];
