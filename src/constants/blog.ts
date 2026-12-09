export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export interface BlogCover {
  src: string;
  alt: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readMinutes: number;
  tags: string[];
  cover: BlogCover;
  body: BlogBlock[];
}

const blogCover = (slug: string, alt: string): BlogCover => ({
  src: `/blog/${slug}.jpg`,
  alt,
});

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "we-dont-sell-placement",
    title: "We do not sell placement. Here is what we do instead.",
    excerpt:
      "A 100% placement poster is a sales page. Recruiters hire a Git history, a live URL, and a student who can explain a blocked PR.",
    date: "2026-09-02",
    readMinutes: 6,
    tags: ["Hiring", "Honesty"],
    cover: blogCover(
      "we-dont-sell-placement",
      "Laptop on a dark desk showing a live product and a git history instead of a certificate.",
    ),
    body: [
      {
        type: "p",
        text: "If you have sat through a campus “industrial training” pitch, you have heard the number. 100% placement. Dream companies. A binder of offer letters from last year that nobody can verify.",
      },
      {
        type: "p",
        text: "DevHub Academy will not print that number. Not because we dislike students getting hired (that is the point of the floor), but because we cannot honestly control a recruiter, a headcount freeze, or whether you show up able to explain your own module.",
      },
      {
        type: "h2",
        text: "What a recruiter actually opens",
      },
      {
        type: "p",
        text: "Service-firm project rounds and GCC take-homes look at three artefacts. A PDF certificate is not one of them.",
      },
      {
        type: "ul",
        items: [
          "A production URL that loads. Localhost and a ZIP on a pen drive fail this test.",
          "A GitHub graph that is not one commit on 1 May. They will open a pull request.",
          "A story: I owned auth. Review blocked me on the session cookie. Here is the follow-up commit.",
        ],
      },
      {
        type: "h2",
        text: "What we run instead of a guarantee",
      },
      {
        type: "p",
        text: "Placement support is a coaching loop on top of the code. Target-company mapping (TCS / Infosys CoE, a GCC, or a product team). An ATS résumé rewritten from your real PRs. Two scored mocks on the 3-month track, five on the 6-month, including HR and DSA-lite. Soft skills: written standups first, then voice.",
      },
      {
        type: "quote",
        text: "We help you walk into the company you want with proof. The offer still depends on you and the recruiter.",
      },
      {
        type: "h2",
        text: "How to talk about this in an HR screen",
      },
      {
        type: "p",
        text: "Do not say “they guaranteed Infosys.” Say: “I spent 12 weeks on a simulated floor. I owned a named module on a live SaaS. Here is the URL. Here is the PR that failed review and how I fixed it.” That sentence survives a background check. A placement percentage does not.",
      },
    ],
  },
  {
    slug: "ai-that-survives-code-review",
    title: "AI that survives code review",
    excerpt:
      "Cursor is allowed from week 1. Unread generated diffs are not. This is how companies actually want you to use a model.",
    date: "2026-08-18",
    readMinutes: 7,
    tags: ["AI", "Review"],
    cover: blogCover(
      "ai-that-survives-code-review",
      "Engineer reviewing a code diff on two monitors in a dark studio.",
    ),
    body: [
      {
        type: "p",
        text: "Students arrive in two camps. One treats Cursor like cheating and types every line by hand. The other pastes the assignment into a chat, copies the output, and hopes the reviewer is tired.",
      },
      {
        type: "p",
        text: "Neither is how a company works in 2026. The floor rule is simple: use AI to move faster, own every line you merge. Blind copy-paste gets rejected.",
      },
      {
        type: "h2",
        text: "The company workflow we rehearse",
      },
      {
        type: "ul",
        items: [
          "You write the ticket acceptance criteria in English before you prompt.",
          "You let the model draft. You read the diff as if a junior intern wrote it.",
          "You delete the insecure query, the invented import, and the test that asserts nothing.",
          "Your PR description says what you generated, what you changed, and how you checked it.",
        ],
      },
      {
        type: "h2",
        text: "What fails on our floor",
      },
      {
        type: "p",
        text: "A pull request where you cannot explain a function the model invented. A commit that includes an API key the chatbot put in a .env example. A “refactor” that rewrites 400 lines you did not read. Staff review happens after peer review. If the author cannot walk the diff on a huddle, it does not merge.",
      },
      {
        type: "quote",
        text: "I prompted a first draft, then rejected the insecure query and wrote the test. That sentence is hireable. “ChatGPT did my internship” is not.",
      },
      {
        type: "h2",
        text: "Why this matters in a take-home",
      },
      {
        type: "p",
        text: "Many service companies now allow AI in take-homes if you declare it. They will still ask you to change a requirement live. If you only know how to regenerate, you stall. If you have spent 12 weeks supervising a model on a real module, you can edit.",
      },
    ],
  },
  {
    slug: "recruiters-click-the-url",
    title: "Recruiters click the URL. They do not read the certificate first.",
    excerpt:
      "Hours on a PDF help a TPO. A hiring manager loads the app. Here is what “done” means on the DevHub floor.",
    date: "2026-08-04",
    readMinutes: 5,
    tags: ["Proof", "CampusOps"],
    cover: blogCover(
      "recruiters-click-the-url",
      "Hand on a trackpad, laptop glowing with a live product in the browser.",
    ),
    body: [
      {
        type: "p",
        text: "Your college training and placement office may need a letter with hours. We print that: name, 144 or 300+ hours, project title, GitHub org, live URL. Confirm with the TPO before you pay. We are not a PDF mill and we are not AICTE.",
      },
      {
        type: "p",
        text: "The person who can give you a job does a different check. They paste the URL. If it 404s, the conversation is over. If it loads, they ask who built the login screen.",
      },
      {
        type: "h2",
        text: "Done means merged",
      },
      {
        type: "p",
        text: "Work comes from a backlog, not a WhatsApp voice note. One ticket in progress. You do not commit to main. Peer review, then staff. A feature that lives on your laptop is not done. A feature on the production link is done.",
      },
      {
        type: "h2",
        text: "Named ownership",
      },
      {
        type: "p",
        text: "CampusOps is a small multi-tenant SaaS: auth, directory, notices, an admin path. Each seat owns a module. In a mock you cannot say “we all did everything.” You say the table, the PR, and the bug that showed up after deploy.",
      },
      {
        type: "ul",
        items: [
          "3-month Immersion: ship the SaaS with CI, types, and a live certificate URL.",
          "6-month Fellowship: jobs, cache, real-time, an AI feature with a 30-question eval set, panel defense.",
        ],
      },
      {
        type: "quote",
        text: "Open my repo. The graph is not one commit on 1 May.",
      },
    ],
  },
  {
    slug: "polytechnic-or-btech",
    title: "Polytechnic or B.Tech: which floor you should join",
    excerpt:
      "Same PR rules. Different calendar. A honest map for diploma final year, Eng 3rd, and people who still need a foundation week.",
    date: "2026-07-21",
    readMinutes: 6,
    tags: ["Tracks", "Admissions"],
    cover: blogCover(
      "polytechnic-or-btech",
      "Two students on laptops in a late-night video call, coding from different rooms.",
    ),
    body: [
      {
        type: "p",
        text: "We do not run five syllabi by year. There is a foundation workshop, a 3-month Immersion, and a 6-month Fellowship. The default buyers are Polytechnic final year and B.Tech third year. Everyone still has to pass the coding gate.",
      },
      {
        type: "h2",
        text: "If you are diploma final year",
      },
      {
        type: "p",
        text: "The 3-month Immersion is the product. Twelve weeks, about 10–12 hours a week beside the semester, evening huddles twice a week. You need a laptop and 12 clear weeks. If your internship window is shorter, wait for the next batch rather than ghosting week 6.",
      },
      {
        type: "h2",
        text: "If you are B.Tech third year",
      },
      {
        type: "p",
        text: "Immersion still works. The 6-month Fellowship is the better fit if you can give two semesters of evenings: systems work colleges skip (queues, indexes, WebSockets, RAG with evals) plus a recorded interview loop. Eng fourth year can join Immersion only if they truly have 12 weeks before project viva season eats the calendar.",
      },
      {
        type: "h2",
        text: "If you are second year",
      },
      {
        type: "p",
        text: "Do not buy the 12-week floor yet. You will drown in review comments you cannot parse. Start with a foundation workshop, then come back. Non-CS branches are eligible if they pass the same gate: a small function plus clone-and-run.",
      },
      {
        type: "ul",
        items: [
          "Group of 3+ from the same campus gets the group rate. Name your batchmates on the form.",
          "Hardship seats are capped at 10% of the cohort. Ask on the admissions mail, do not negotiate in the Discord DMs.",
        ],
      },
      {
        type: "quote",
        text: "Same floor, same PR rules. 3 months ships a SaaS. 6 months adds systems and an AI feature with evals.",
      },
    ],
  },
  {
    slug: "evening-floor-cadence",
    title: "The evening floor: 20-minute huddles, not a 9-to-5 classroom",
    excerpt:
      "How a solo operator covers four squads in two nights, and why written standups exist before anyone unmutes.",
    date: "2026-07-07",
    readMinutes: 6,
    tags: ["Cadence", "Remote"],
    cover: blogCover(
      "evening-floor-cadence",
      "Evening desk with a laptop, headphones, and city lights outside the window.",
    ),
    body: [
      {
        type: "p",
        text: "DevHub is fully online. There is no lab booking and no office. The floor runs beside a regular semester: about 10 to 12 hours a week, with live voice twice a week between 6:30 and 9:00 pm India time.",
      },
      {
        type: "h2",
        text: "Why huddles are 20 minutes",
      },
      {
        type: "p",
        text: "A two-hour “class” invites lectures. A 20-minute huddle forces a board: what merged, what is blocked, what you will open tomorrow. Quiet students write first in Discord. Voice is for the blocker, not for reading the ticket aloud.",
      },
      {
        type: "ul",
        items: [
          "Written standup every weekday: yesterday, today, blocker.",
          "Two evening huddles cover four squads across two nights.",
          "Friday is demo: a live URL or it did not happen.",
        ],
      },
      {
        type: "h2",
        text: "Timezone honesty",
      },
      {
        type: "p",
        text: "The cohort is Vidarbha-first. If you join from another country, you still attend the IST huddles or you do not take the seat. Async standups are mandatory; live huddles are how review actually lands. We will not pretend a US evening and an Indian evening are the same batch.",
      },
      {
        type: "quote",
        text: "Helpdesk is Discord, not WhatsApp. If it is not in the channel, it is not on the board.",
      },
    ],
  },
  {
    slug: "screen-share-admission-gate",
    title: "What the 15-minute admission screen-share actually checks",
    excerpt:
      "Not an interview. A laptop, a browser, and a clone-and-run. Phone-only students fail this on purpose.",
    date: "2026-06-23",
    readMinutes: 5,
    tags: ["Admissions", "Laptop"],
    cover: blogCover(
      "screen-share-admission-gate",
      "Over-the-shoulder view of a student sharing a code editor on a video call.",
    ),
    body: [
      {
        type: "p",
        text: "A seat is not sold until the gate passes. Fifteen minutes on a voice call, screen shared. We are not grading your personality. We are checking whether you can be on the floor without becoming a support ticket.",
      },
      {
        type: "h2",
        text: "The checklist",
      },
      {
        type: "ul",
        items: [
          "A laptop (not a phone) that can run Node, Chrome, and Cursor or VS Code.",
          "Internet that holds a 20-minute call without freezing the share.",
          "Clone a public repo, install, run. If npm is a mystery, the 12-week floor will be misery.",
          "A small function in TypeScript or JavaScript: read it, change it, explain it.",
        ],
      },
      {
        type: "h2",
        text: "What we are not testing",
      },
      {
        type: "p",
        text: "LeetCode hard. System design. Your college rank. A second-year who panics at git clone should take the foundation workshop, not Immersion. Failing the gate is cheaper than paying for a cohort you cannot attend.",
      },
      {
        type: "quote",
        text: "Phone-only is not this program. Admission includes a 15-minute screen-share gate.",
      },
    ],
  },
  {
    slug: "pull-requests-seniors-read",
    title: "How to write a pull request a senior will actually read",
    excerpt:
      "Title, scope, test plan, and the sentence that admits what AI drafted. This is the artefact recruiters open.",
    date: "2026-06-09",
    readMinutes: 7,
    tags: ["Git", "Review"],
    cover: blogCover(
      "pull-requests-seniors-read",
      "A dark-theme code review on a large monitor with a keyboard and coffee.",
    ),
    body: [
      {
        type: "p",
        text: "On the floor you do not commit to main. Peer review, then staff. The pull request is the work product. A dump of files with “fixes” in the title is how unread AI diffs sneak in.",
      },
      {
        type: "h2",
        text: "A PR we will merge",
      },
      {
        type: "ul",
        items: [
          "Title: verb + module. “Fix session cookie on tenant login”, not “updates”.",
          "Body: why this ticket, what you changed, how you checked it (URL, test, screenshot).",
          "Size: one ticket. A 40-file “cleanup” is how bugs hide.",
          "AI note: what the model drafted, what you deleted, what you still own.",
        ],
      },
      {
        type: "h2",
        text: "Comments are part of the job",
      },
      {
        type: "p",
        text: "When a reviewer asks “why this index?”, you answer in the thread, then push. You do not rebuild the feature in a new branch and ghost the review. Soft skills on this floor are graded: standup English and PR English count like code.",
      },
      {
        type: "quote",
        text: "I owned auth. Here is the PR the reviewer blocked, and how I fixed it.",
      },
    ],
  },
  {
    slug: "group-of-three",
    title: "Why the group-of-three price exists",
    excerpt:
      "Not a coupon code. Three peers who can keep each other on the board. How to name batchmates without turning Discord into a discount chat.",
    date: "2026-05-26",
    readMinutes: 4,
    tags: ["Pricing", "Campus"],
    cover: blogCover(
      "group-of-three",
      "Three students collaborating around laptops in a cafe at dusk.",
    ),
    body: [
      {
        type: "p",
        text: "Three or more students who enroll together pay the group rate. That is a planning tool, not a flash sale. Squads of friends from the same polytechnic actually show up to huddles. Random coupon hunters do not.",
      },
      {
        type: "h2",
        text: "How to use it",
      },
      {
        type: "p",
        text: "Name your batchmates on the enroll form. They each still pass the screen-share gate. If one fails the gate, the others can still join at individual list price, or wait for a complete group. We will not hold a seat hostage for a friend who never opens mail.",
      },
      {
        type: "ul",
        items: [
          "Hardship seats are a separate 10% cap. Ask on admissions mail.",
          "Prices are GST-inclusive in Indian rupees on the public site. The invoice you receive is controlling.",
        ],
      },
      {
        type: "quote",
        text: "Do not negotiate rates in Discord DMs. The form and the invoice are the contract.",
      },
    ],
  },
  {
    slug: "mocks-like-week-one",
    title: "Mock interviews that sound like week one at a company",
    excerpt:
      "Project discussion, DSA-lite, HR. What we score, what we ignore, and why a recorded loop exists on the six-month track.",
    date: "2026-05-12",
    readMinutes: 6,
    tags: ["Hiring", "Mocks"],
    cover: blogCover(
      "mocks-like-week-one",
      "Engineer in a mock interview on a laptop video call, notes beside the keyboard.",
    ),
    body: [
      {
        type: "p",
        text: "College vivas reward a memorised definition. Company loops reward a module you can defend. Our mocks are scored against that second exam.",
      },
      {
        type: "h2",
        text: "The three rooms",
      },
      {
        type: "ul",
        items: [
          "Project: your module, a bug, a tradeoff. “We all did everything” is an automatic miss.",
          "DSA-lite: arrays, hashes, complexity in plain language. Not a Codeforces handle.",
          "HR: why you, why this company, no scripted fluff. Two minutes, tied to shipped work.",
        ],
      },
      {
        type: "h2",
        text: "How many",
      },
      {
        type: "p",
        text: "Immersion: two scored mocks. Fellowship: five, including a recorded full loop you can watch back. Feedback is specific: the sentence you said, the sentence to say next time. We still do not guarantee the offer.",
      },
      {
        type: "quote",
        text: "This is my live URL. This was my part. This is what broke in staging.",
      },
    ],
  },
  {
    slug: "discord-not-whatsapp",
    title: "Discord is the office. WhatsApp is not a helpdesk.",
    excerpt:
      "Why tickets live in a backlog, why DMs do not count as standups, and how a remote floor stays fair for 20 seats.",
    date: "2026-04-28",
    readMinutes: 5,
    tags: ["Remote", "Culture"],
    cover: blogCover(
      "discord-not-whatsapp",
      "Night desk with a laptop as the workplace and a phone set aside.",
    ),
    body: [
      {
        type: "p",
        text: "Indian campus training often runs on a faculty WhatsApp group: voice notes, unmarked “sir please check”, files that vanish. That does not scale to review, and it trains the wrong muscle for a GCC or product team.",
      },
      {
        type: "h2",
        text: "The office stack",
      },
      {
        type: "p",
        text: "Discord is where huddles and standups live. GitHub is where work lives. If a question is not in the squad channel, staff did not see it. DMs are for private hardship or gate scheduling, not for “please merge”.",
      },
      {
        type: "ul",
        items: [
          "One ticket in progress. Done means merged.",
          "No unmarked dumps of ZIP files.",
          "AI questions belong on the PR, so the next student can learn from the thread.",
        ],
      },
      {
        type: "h2",
        text: "Fairness",
      },
      {
        type: "p",
        text: "A solo operator cannot remember 20 private chats. Public channels are how a quiet diploma student gets the same review as a loud one. That is the point of a simulated company, not a tuition WhatsApp.",
      },
      {
        type: "quote",
        text: "Work comes from a backlog, not a WhatsApp voice note.",
      },
    ],
  },
];

export const getBlogPost = (slug: string): BlogPost | undefined =>
  BLOG_POSTS.find((post) => post.slug === slug);

export const getRelatedPosts = (slug: string): BlogPost[] =>
  BLOG_POSTS.filter((post) => post.slug !== slug).slice(0, 3);

export const formatBlogDate = (iso: string): string =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

