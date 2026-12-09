import { REFUND_DAYS } from "@/constants/site";
import {
  LEGAL_CONTACT,
  LEGAL_COUNTRY,
  LEGAL_ENTITY,
  LEGAL_LANGUAGE,
  LEGAL_TIMEZONE,
  LEGAL_VENUE,
} from "@/constants/legal";
import { GROUP_MIN_SIZE, TRACKS, formatInr } from "@/constants/tracks";

import type { ContentSection } from "@/components/content-sections";

const threeMonth = TRACKS.find((track) => track.id === "3m");
const sixMonth = TRACKS.find((track) => track.id === "6m");

export const TERMS_SECTIONS: ContentSection[] = [
  {
    id: "definitions",
    title: "Definitions and interpretation",
    paragraphs: [
      `In these Terms, “${LEGAL_ENTITY}”, “we”, “us”, and “our” mean the operator of the remote engineering-floor programme. “You” and “student” mean the individual who enrolls, or a parent or legal guardian contracting on behalf of a student under 18. “Floor” means the Discord workspace, GitHub organisation, live CampusOps application, huddles, and review process. “Programme” means the 3-month Immersion, 6-month Fellowship, or any foundation workshop we confirm in writing.`,
      "Headings are for convenience only. “Including” means including without limitation. If these Terms are translated, the English text controls in the event of conflict.",
    ],
  },
  {
    id: "agreement",
    title: "Agreement to these Terms",
    paragraphs: [
      `These Terms form a binding agreement when you submit the enrollment form, pay tuition, or otherwise accept a seat. Electronic acceptance (including clicking enroll and paying by UPI, card, or bank transfer) has the same effect as a wet-ink signature, to the extent permitted by applicable law.`,
      `We operate fully online. There is no physical campus office. Notices: ${LEGAL_CONTACT}. Timezone for deadlines: ${LEGAL_TIMEZONE}.`,
    ],
  },
  {
    id: "eligibility",
    title: "Eligibility, age, and international students",
    paragraphs: [
      "You must be able to contract under the law of your country of residence. If you are under 18, a parent or guardian must complete enrollment and remain copied on admissions mail.",
      "The Programme is taught in English and scheduled for India Standard Time evening huddles. Students outside India may enroll if they pass the screen-share gate and can attend live sessions. We do not sponsor visas, immigration status, or student-work authorisation. You are responsible for any local tax, foreign-exchange fee, or education-regulation that applies to you.",
      "We may refuse a seat if the cohort is full, the gate fails, or the Programme is a poor fit (for example a second-year student who still needs a foundation workshop).",
    ],
  },
  {
    id: "admission",
    title: "Admission gate",
    paragraphs: [
      "A seat is not confirmed until you pass a roughly 15-minute screen-share: a laptop that can run Node, Chrome, and Cursor or VS Code; a connection that holds a voice call; clone-and-run of a sample repo; a short coding check. Phone-only participation is not permitted.",
      "Passing the gate does not create an employment relationship, internship with a third-party employer, or academic credit unless your institution independently accepts the hours.",
    ],
  },
  {
    id: "programme",
    title: "What you are buying, and what you are not",
    paragraphs: [
      "You are buying a supervised, simulated software-engineering floor: tickets, pull requests, a live SaaS (CampusOps), huddles, review, and the certificate artefacts described on the site. AI tools are allowed as a supervised teammate. Blind copy-paste and unread generated diffs fail review.",
      "You are not buying: a university degree; AICTE, MSBTE, UGC, or other statutory affiliation; employment; a stipend; a placement or interview at a named company; or consumer software licensed for production use beyond the teaching product.",
    ],
  },
  {
    id: "fees",
    title: "Fees, taxes, currency, and invoices",
    paragraphs: [
      `Public list prices at the date of this version are GST-inclusive Indian rupees: 3-month Immersion ${formatInr(threeMonth?.listPrice ?? 0)} (group of ${GROUP_MIN_SIZE}+ ${formatInr(threeMonth?.groupPrice ?? 0)}); 6-month Fellowship ${formatInr(sixMonth?.listPrice ?? 0)} (group ${formatInr(sixMonth?.groupPrice ?? 0)}). The invoice or payment confirmation we issue is controlling if a later cohort publishes a different price.`,
      "Prices are denominated in INR. If you pay from another currency, your bank or gateway FX rate and fees are yours. For students billed in India, GST is included as shown on the tax invoice. For cross-border supply, tax treatment follows the invoice (including any export-of-services position). You remain responsible for VAT, GST, or similar in your country if that law applies to you.",
      "Group pricing requires named batchmates on the form. Each person still passes the gate. Hardship seats are capped at 10% of a cohort and must be requested by email, not in Discord DMs.",
    ],
  },
  {
    id: "withdrawal",
    title: "Cooling-off, refunds, and cancellation",
    paragraphs: [
      `Contractual refund (all students): full refund if you withdraw by email within ${REFUND_DAYS} days of payment. After that window, tuition is non-refundable except where mandatory consumer law says otherwise.`,
      "EEA and United Kingdom consumers: you may have a statutory 14-day right to withdraw from a distance contract. To exercise it, email us a clear statement before the period ends. If you ask us to start the Floor (GitHub invite, Discord access, tickets) during those 14 days, you acknowledge that performance of a digital service has begun and that you may lose the remainder of the withdrawal right, or owe a proportionate amount, as Directive 2011/83/EU (and UK equivalent) allow.",
      "If we cancel a cohort before it starts, we refund in full. If we stop a running cohort for reasons we control, we refund unused calendar weeks pro rata. Chargebacks initiated without first emailing us may result in seat suspension while the dispute is reviewed.",
    ],
  },
  {
    id: "conduct",
    title: "Acceptable use and floor conduct",
    paragraphs: [
      "The Floor is Discord + GitHub. WhatsApp is not a helpdesk. You will keep one ticket in progress, open pull requests instead of committing to main, and treat AI as a teammate you supervise.",
      "You must not harass others; submit another person’s work as your own; share secrets, malware, or unlawful content; attempt to disrupt GitHub, Discord, or CampusOps; or repeatedly miss huddles without notice. We may warn, suspend, or remove you. Removal after a written warning for serious or repeated breach is without refund except where law requires.",
    ],
  },
  {
    id: "third-parties",
    title: "Third-party platforms",
    paragraphs: [
      "You will create or use accounts on GitHub and Discord (and any payment gateway we name on the invoice). Their terms and privacy notices apply to those services. We are not responsible for outages or policy changes on those platforms. You must not share org credentials.",
    ],
  },
  {
    id: "ip",
    title: "Intellectual property",
    paragraphs: [
      "CampusOps, curricula, recordings we make of huddles (if any), and teaching materials remain ours or our licensors’. We grant you a personal, non-exclusive, non-transferable licence to use them only for participating in the Programme.",
      "You retain copyright in original code you author. You grant us a worldwide, royalty-free licence to keep that code in the shared repository and live application for teaching, demonstration, and the certificate artefacts recruiters click. You may show your commits, pull requests, and the live URL in interviews and on your CV.",
      "Feedback you send may be used to improve the Programme without obligation to you.",
    ],
  },
  {
    id: "certificates",
    title: "Certificates and academic recognition",
    paragraphs: [
      "Certificates state your name, hours, project title, GitHub organisation URL, and live app URL. They are not a degree. Confirm with your institution or training-and-placement office before you enroll if you need the hours for a mandatory internship. We do not warrant that any university, employer, or immigration authority will accept the certificate.",
    ],
  },
  {
    id: "placement",
    title: "No employment and no placement guarantee",
    paragraphs: [
      "The Floor is an educational simulation. It does not make you our employee, intern, or contractor, and it does not place you with a third-party employer. We may provide résumé support, mock interviews, and soft-skills drills. We do not guarantee a job, stipend, or interview at a named company. Offers depend on you and the recruiter.",
    ],
  },
  {
    id: "warranties",
    title: "Disclaimers",
    paragraphs: [
      "To the maximum extent permitted by law, the Programme is provided “as is”. We do not warrant uninterrupted Discord or GitHub access, that CampusOps will be error-free, or that completing the Programme will result in employment or academic credit.",
      "Nothing in these Terms excludes or limits liability for death or personal injury caused by negligence, fraud, fraudulent misrepresentation, or any liability that cannot be excluded under the laws of your country of residence (including non-excludable consumer guarantees in Australia, and mandatory rights of EEA/UK consumers).",
    ],
  },
  {
    id: "liability",
    title: "Limitation of liability",
    paragraphs: [
      "We are not liable for lost job offers, college attendance marks, immigration outcomes, your internet outage, FX losses, or third-party platform failure. Except for the non-excludable liabilities above, our aggregate liability arising out of a paid cohort is capped at the tuition you paid us for that cohort.",
      "We are not liable for indirect, incidental, special, consequential, or punitive damages, or lost profits, to the extent such exclusion is allowed where you live.",
    ],
  },
  {
    id: "indemnity",
    title: "Indemnity",
    paragraphs: [
      "You will indemnify us against claims arising from your content, your breach of these Terms, or your misuse of the Floor, except to the extent caused by our fraud or proven negligence, and except where indemnity is prohibited for consumers in your jurisdiction.",
    ],
  },
  {
    id: "force-majeure",
    title: "Force majeure",
    paragraphs: [
      "We are not in breach for delay caused by events beyond reasonable control, including outages at GitHub or Discord, widespread network failure, epidemic, or government restriction. If such an event lasts more than 30 days, either party may cancel remaining unused weeks for a pro-rata refund.",
    ],
  },
  {
    id: "suspension",
    title: "Suspension, termination, and survival",
    paragraphs: [
      "You may stop participating at any time; refunds follow the withdrawal section. We may suspend access for non-payment, gate failure after a conditional offer, or conduct breach. Sections that by nature should survive (IP, disclaimers, liability, governing law, privacy pointer) survive termination.",
    ],
  },
  {
    id: "privacy-pointer",
    title: "Privacy",
    paragraphs: [
      "Personal data is handled under our Privacy Policy, which is incorporated by reference. International transfers to GitHub and Discord are described there.",
    ],
  },
  {
    id: "changes-terms",
    title: "Changes to these Terms",
    paragraphs: [
      "We may update these Terms for a future cohort. Material changes will be posted with a new version date and emailed to seated students. Continued participation after the effective date is acceptance, except that a seated student who objects in writing before the next huddle may finish the paid cohort under the prior version.",
    ],
  },
  {
    id: "general",
    title: "General",
    paragraphs: [
      "These Terms are the entire agreement for the Programme and supersede prior pitches or campus slides. If a court finds a clause unenforceable, the rest remains in force. Failure to enforce is not a waiver. You may not assign your seat; we may assign the agreement to a successor operator. There are no third-party beneficiaries except as mandatory law requires.",
      `Notices to us must be emailed to ${LEGAL_CONTACT}. Notices to you may be sent to the email on your enrollment form.`,
    ],
  },
  {
    id: "law",
    title: "Governing law and disputes",
    paragraphs: [
      `These Terms are governed by the laws of ${LEGAL_COUNTRY}, without regard to conflict-of-law rules and without applying the UN Convention on Contracts for the International Sale of Goods (this is a services agreement).`,
      `Courts at ${LEGAL_VENUE} have exclusive jurisdiction, except: (a) EEA/UK consumers may bring proceedings in the courts of their Member State or UK country of residence, and we may sue only in those courts; (b) nothing prevents either party from seeking interim injunctive relief in any competent court; (c) you may have a right to use an EU online dispute-resolution process if it remains available.`,
      "Before filing, both parties will try in good faith to resolve a dispute by email for 15 days.",
    ],
    bullets: [
      `Contracting entity: ${LEGAL_ENTITY}`,
      `Governing law: ${LEGAL_COUNTRY}`,
      `Venue: ${LEGAL_VENUE}`,
      `Language: ${LEGAL_LANGUAGE}`,
      `Contact: ${LEGAL_CONTACT}`,
    ],
  },
];
