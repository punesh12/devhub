import {
  LEGAL_CONTACT,
  LEGAL_COUNTRY,
  LEGAL_EFFECTIVE_DATE,
  LEGAL_ENTITY,
  LEGAL_VENUE,
} from "@/constants/legal";

import type { ContentSection } from "@/components/content-sections";

export const PRIVACY_SECTIONS: ContentSection[] = [
  {
    id: "controller",
    title: "Who is responsible for your data",
    paragraphs: [
      `${LEGAL_ENTITY} is the data controller (GDPR / UK GDPR) and data fiduciary (India Digital Personal Data Protection Act, 2023) for personal data collected through this website, enrollment, and the Floor. We are established in ${LEGAL_COUNTRY}, with programme operations oriented to ${LEGAL_VENUE}.`,
      `Privacy contact: ${LEGAL_CONTACT}. We do not currently appoint a statutory Data Protection Officer; that mailbox is the contact point for access, deletion, and complaints. Effective date: ${LEGAL_EFFECTIVE_DATE}.`,
    ],
  },
  {
    id: "scope",
    title: "Scope and regional notices",
    paragraphs: [
      "This policy applies worldwide to visitors, applicants, and enrolled students. Mandatory local law prevails if it grants you stronger rights than this policy.",
      "EEA and UK: we describe legal bases under GDPR / UK GDPR below. You may lodge a complaint with your supervisory authority (for example the ICO in the UK).",
      "India: we process as a data fiduciary under the DPDP Act, 2023 and any rules in force. You may raise a grievance at the contact above.",
      "California: we do not sell or share personal information as those terms are defined in the CCPA/CPRA. If that ever changes, we will update this policy and offer required opt-outs. We do not use or disclose sensitive personal information for purposes that require a right to limit under CPRA.",
      "Other US states with consumer privacy laws: we do not sell personal data for money. You may email us to exercise access, deletion, or correction rights to the extent those laws apply.",
    ],
  },
  {
    id: "categories",
    title: "Categories of personal data",
    paragraphs: ["We collect only what admissions and the Floor need:"],
    bullets: [
      "Identity and contact: name, email, phone or WhatsApp number, college, branch, year, country of residence.",
      "Admission artefacts: screen-share notes, device/OS check, short coding-gate result, guardian contact if you are under 18.",
      "Floor artefacts: GitHub username, Discord ID, pull requests, standup text, review comments, mock-interview scores.",
      "Payment metadata: amount, currency, GST or tax invoice fields, UTR or gateway reference. We do not store full card PANs.",
      "Website telemetry: pages viewed, approximate region, device type, and security logs. We do not run advertising pixels or sell lists to data brokers.",
    ],
  },
  {
    id: "sources",
    title: "Sources",
    paragraphs: [
      "You, when you fill the form or join the Floor. GitHub and Discord, when you use those accounts in our org/server. Payment providers, when you pay. We do not buy student lists.",
    ],
  },
  {
    id: "purposes",
    title: "Purposes and legal bases",
    paragraphs: [
      "We use personal data to admit you, run the cohort, issue a certificate, send Floor notices, meet tax and accounting law, keep the site secure, and (only if you opt in) tell you about a later batch. We do not sell personal data. We do not use student code to train public foundation models.",
    ],
    bullets: [
      "Contract: performing the training agreement (GDPR Art. 6(1)(b); DPDP: processing for the specified purpose you requested).",
      "Consent: marketing emails; optional recordings. You may withdraw consent without losing your seat or certificate.",
      "Legitimate interests (GDPR Art. 6(1)(f)): securing the site, preventing fraud, improving the curriculum from aggregated feedback, balanced against your rights.",
      "Legal obligation: tax invoices and records (GDPR Art. 6(1)(c); Indian tax law).",
    ],
  },
  {
    id: "processors",
    title: "Recipients and processors",
    paragraphs: [
      "Staff (currently a solo operator, plus any named teaching assistant) see PRs and standups in order to review them. GitHub, Inc. and Discord, Inc. (United States) process Floor activity under their terms. You will hold accounts there. Email and invoicing may run through standard cloud providers we use to send mail and tax invoices.",
      "We do not disclose student data to recruiters without your instruction (for example if you ask us to refer a GitHub URL).",
    ],
  },
  {
    id: "transfers",
    title: "International transfers",
    paragraphs: [
      "If you are in the EEA, UK, or another region with transfer rules, your data may be processed in India (where we operate) and in the United States (GitHub, Discord, and some email or payment tools).",
      "Where GDPR or UK GDPR applies, we rely on an adequacy decision if one exists, or on Standard Contractual Clauses (and the UK international data transfer addendum where required), plus the technical measures described under Security. Where DPDP rules on cross-border transfer apply, we follow those restrictions.",
    ],
  },
  {
    id: "retention",
    title: "Retention",
    paragraphs: [
      "We keep data only as long as needed for the purposes above, then delete or irreversibly aggregate it, unless a longer legal hold applies.",
    ],
    bullets: [
      "Enrollment and tax invoices: 8 years (or longer if a pending dispute or statutory hold).",
      "Git history in the teaching org: for as long as the CampusOps repository exists, because that is the artefact recruiters click. You may still request erasure of profile fields we control.",
      "Standup exports used for the certificate file: 3 years.",
      "Marketing contacts: until you unsubscribe, then suppression as required.",
      "Website security logs: typically 90 days unless investigating an incident.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies and similar technologies",
    paragraphs: [
      "We use only what is needed to run the site: theme preference (localStorage), and any strictly necessary session cookies. We do not use advertising cookies or cross-site tracking. If we ever add analytics cookies that are not strictly necessary, we will ask for consent where GDPR/ePrivacy requires it.",
    ],
  },
  {
    id: "rights",
    title: "Your rights",
    paragraphs: [
      `Email ${LEGAL_CONTACT} to exercise rights. We will verify the request and respond within the time your law requires (for GDPR, generally one month).`,
    ],
    bullets: [
      "GDPR / UK GDPR: access, rectification, erasure, restriction, portability, objection to legitimate-interests processing, withdraw consent, lodge a complaint with a supervisory authority.",
      "DPDP Act, 2023: access, correction, erasure, and grievance as the Act and rules provide.",
      "CCPA/CPRA (if applicable): know, delete, correct; we do not sell or share. You will not be discriminated against for exercising these rights.",
      "We may retain merged pull requests, invoices, or security logs where the law, the integrity of the shared repository, or establishment of legal claims requires it, and we will explain if we refuse a request.",
    ],
  },
  {
    id: "automated",
    title: "Automated decisions",
    paragraphs: [
      "The admission screen-share is conducted and decided by a human. We do not make solely automated decisions that produce legal or similarly significant effects about your seat.",
    ],
  },
  {
    id: "children",
    title: "Children and students under 18",
    paragraphs: [
      "The Programme is aimed at college students. We do not knowingly enroll children under 16. Ages 16–17 require a parent or guardian on the enrollment mail. If you believe we hold data of a younger child, email us and we will delete it except where the law requires a record of the request.",
    ],
  },
  {
    id: "security",
    title: "Security",
    paragraphs: [
      "GitHub organisation and Discord access are invite-only. We do not ask for passwords on WhatsApp. You must not commit secrets into the repository and should use disk encryption on your laptop. No method of transmission is perfectly secure; we will notify you of a personal-data breach as GDPR, DPDP, and other applicable laws require.",
    ],
  },
  {
    id: "complaints",
    title: "Complaints",
    paragraphs: [
      `Start with ${LEGAL_CONTACT}. EEA/UK users may also contact their data protection authority. Indian users may use the grievance path under the DPDP Act once the Data Protection Board mechanism applies to a complaint.`,
    ],
  },
  {
    id: "changes-privacy",
    title: "Changes",
    paragraphs: [
      "Material changes will be posted with a new effective date and emailed to seated students. If a change requires fresh consent under GDPR or DPDP, we will ask for it.",
    ],
  },
];
