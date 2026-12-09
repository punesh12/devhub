import { GROUP_MIN_SIZE, TRACKS, formatInr } from "@/constants/tracks";
import { REFUND_DAYS, REFUND_POLICY } from "@/constants/site";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const threeMonth = TRACKS.find((track) => track.id === "3m");
const sixMonth = TRACKS.find((track) => track.id === "6m");
const threeMonthGroup = formatInr(threeMonth?.groupPrice ?? 0);
const sixMonthGroup = formatInr(sixMonth?.groupPrice ?? 0);

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "college-accept",
    question:
      "Will my college / TPO accept this certificate for mandatory internship submissions?",
    answer:
      "Certificates include student name, hours (144 or 300+), project title, GitHub org URL, and the live app URL. Confirm with your TPO before you enroll. We do not sell a PDF mill.",
  },
  {
    id: "time",
    question: "What is the expected weekly time commitment?",
    answer:
      "About 10 to 12 hours per week on a remote floor: written Discord standups, tickets, and evening huddles (6:30–9:00 pm, twice a week) plus a Friday demo. Designed to sit beside a regular semester.",
  },
  {
    id: "laptop",
    question: "Is this fully online? Do I need a laptop?",
    answer:
      "Yes. Discord + GitHub, no office and no college lab. You must have a laptop that can run Node, Chrome, and Cursor or VS Code, plus internet that holds a 20-minute voice call. Phone-only is not this program. Admission includes a 15-minute screen-share gate.",
  },
  {
    id: "non-cs",
    question: "Are non-CS/IT or diploma students eligible?",
    answer:
      "Diploma final year and B.Tech 3rd year are the default buyers if they pass the week-0 coding gate (a small function plus clone-and-run). Polytechnic 2nd year and Eng 2nd year start with a foundation workshop, not the 12-week floor.",
  },
  {
    id: "group",
    question: "How does the group of 3+ price work?",
    answer:
      `${GROUP_MIN_SIZE} or more peers who enroll together pay the group rate (${threeMonthGroup} for 3 months, ${sixMonthGroup} for 6 months). Name your batchmates on the form. Hardship seats are capped at 10% of the cohort.`,
  },
  {
    id: "refund",
    question: `Can I get a refund within ${REFUND_DAYS} days?`,
    answer: `${REFUND_POLICY} After ${REFUND_DAYS} days, tuition is non-refundable except where consumer law requires otherwise.`,
  },
  {
    id: "placement",
    question: "Do you guarantee a placement at my favorite company?",
    answer:
      "No. We do not sell 100% placement. We do run placement support: target-company mapping, ATS resume, mock interviews (project + DSA-lite + HR), and soft-skills drills so you can walk into that company with proof. Offers still depend on you and the recruiter.",
  },
];
