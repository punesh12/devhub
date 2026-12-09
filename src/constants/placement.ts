export interface PlacementPoint {
  id: string;
  label: string;
}

export interface PlacementPillar {
  id: "support" | "mocks" | "soft";
  eyebrow: string;
  title: string;
  copy: string;
  points: PlacementPoint[];
}

export const PLACEMENT_PILLARS: PlacementPillar[] = [
  {
    id: "support",
    eyebrow: "Placement support",
    title: "A plan for the company you actually want",
    copy: "We map your GitHub and story to service firms, GCCs, or product teams, then coach the application, not a fake 100% placement list.",
    points: [
      { id: "resume", label: "ATS resume and LinkedIn rewrite from your real PRs" },
      { id: "target", label: "Target-company map: TCS / Infosys CoE, GCC, or startup" },
      { id: "apply", label: "How to talk about a take-home and when AI is allowed" },
    ],
  },
  {
    id: "mocks",
    eyebrow: "Mock interviews",
    title: "Rehearse the loop before the real day",
    copy: "3-month: two scored mocks. 6-month: five, including a recorded full loop. Feedback is specific: what you said, what to say next time.",
    points: [
      { id: "project", label: "Project discussion: your module, a bug, a tradeoff" },
      { id: "dsa", label: "DSA-lite: arrays, hashes, complexity in plain language" },
      { id: "hr", label: "HR screen: why you, why this company, no scripted fluff" },
    ],
  },
  {
    id: "soft",
    eyebrow: "Soft skills",
    title: "Sound like someone they can put on a team",
    copy: "Standups, PR descriptions, and English for interviews are graded the same as code. Quiet students still get reps: written first, then voice.",
    points: [
      { id: "standup", label: "Daily written standup: yesterday, today, blocker" },
      { id: "pr", label: "PR titles and review comments a senior would accept" },
      { id: "story", label: "Two-minute “tell me about yourself” tied to shipped work" },
    ],
  },
];
