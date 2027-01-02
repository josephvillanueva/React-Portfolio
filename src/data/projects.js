import BACKLOG_BOARD_ARCH from "../assets/architecture/backlog-board.svg";
import OBJECT_DETECTOR_ARCH from "../assets/architecture/ai-object-detector.svg";
import GIPHY_CLONE_ARCH from "../assets/architecture/giphy-clone.svg";
import RECIPE_RANDOMIZER_ARCH from "../assets/architecture/recipe-randomizer.svg";
import SPEND_MASTER_ARCH from "../assets/architecture/spend-master.svg";
import FRAUD_MASTER_ARCH from "../assets/architecture/fraud-master.svg";
import KAIN_EVERYONE_ARCH from "../assets/architecture/kain-everyone.svg";
import BAYAD_ARCH from "../assets/architecture/bayad.svg";
import GALAW_ARCH from "../assets/architecture/galaw.svg";
import SAPI_ARCH from "../assets/architecture/sapi.svg";
import BANTAY_ARCH from "../assets/architecture/bantay.svg";
import TANAW_ARCH from "../assets/architecture/tanaw.svg";
import SLOTWISE_ARCH from "../assets/architecture/slotwise.svg";
import ROOMLEDGER_ARCH from "../assets/architecture/roomledger.svg";
import INKWELL_ARCH from "../assets/architecture/inkwell.svg";

export const projects = [
  {
    id: 12,
    title: "Desensitizer: Local Document Privacy & AI Governance",
    github: "https://github.com/josephvillanueva/Desensitizer",
    description:
      "Two Windows applications that combine local rules and model review to tokenize identifying information while preserving business rules and table context for later analysis. Encrypted projects keep mapping decisions and support token rehydration.",
    status: "Still experimental, someone has to review the result and it's not an anonymity or compliance guarantee",
    tech: [
      "C# / .NET 8",
      "WPF",
      "Python",
      "Local Model Inference",
      "Document Tokenization",
      "Human Review",
      "AI Governance",
    ],
  },
  {
    id: 16,
    title: "Sapi: Safer Mouse & Keyboard Automation",
    // The repository is private; the download includes this build's source.
    download: "https://github.com/josephvillanueva/React-Portfolio/releases/download/sapi-1.0.10/Sapi-1.0.10-portable.zip",
    description:
      "A Windows app that repeats clicks, scrolls, keys and scripts from named profiles. It records a scroll as you do it, can require the right window before every click, and stops when you move the mouse. Includes schedules, stop alerts, dry runs, a command line and built-in help.",
    status: "Built on Move Mouse, an open-source app by sw3103",
    architecture: {
      src: SAPI_ARCH,
      alt: "The main card, tray and command line start or stop a run loop on Windows. Named profiles and schedules supply its steps. Before each click or key press, safety checks confirm that the user has not taken over and, when turned on, that the target window is in front, and screen checks can wait for a color or image. The run state goes to a log and an optional read-only phone page.",
    },
    tech: ["C#", "WPF", ".NET Framework", "Windows API", "PowerShell Tests", "Tailscale"],
  },
  {
    id: 17,
    title: "Bantay: Web Page Tracking & Alerts",
    description:
      "Right-click any text or number in Firefox to follow it, then get an alert when it changes, appears or passes a limit. Alerts go to Telegram, Discord, Slack, ntfy or any web address, and are saved and retried after an outage. Includes reminders, quiet hours, alerts from other apps, a test mode, AI routine starts and built-in help.",
    architecture: {
      src: BANTAY_ARCH,
      alt: "A Firefox extension opens due pages in the background and sends the tracked parts to a Python service that answers only on the same computer. Its rules decide when an alert is new, and a queue saved to disk sends it to the chosen channel with retries. An alert can also start a routine the user turned on: a Claude routine, limited to the access they ticked, or one saved in Tanaw. Trackers, state and tokens stay in local files.",
    },
    tech: ["Firefox Extension", "JavaScript", "Python", "Local HTTP API", "Telegram Bot API", "Claude Code"],
  },
  {
    id: 19,
    title: "Tanaw: Custom MCP for Firefox",
    description:
      "A custom MCP that lets AI apps such as Claude Code and Codex work in Firefox, built so its owner knows exactly what it can see. It reads open tabs on the sites you allow, or on every https site except a blocked list. It can also click and type, and you choose how often it asks first. Passwords, payments and sign-ins stay off, it only sends or deletes what was listed when the task started, and the activity log has no page content.",
    status: "Still early, version 0.8.2 is installed in my Firefox",
    architecture: {
      src: TANAW_ARCH,
      alt: "An AI app such as Claude Code or Codex starts a local server with tools for reading pages, doing tasks and running saved routines. The server talks to a small companion that Firefox starts, with no network port, and writes an activity log without page text. Inside the extension, a site check needs both Firefox and Tanaw to allow a site, in one of two modes, before the page reader returns visible text, and checks again after each read. How often a person is asked depends on the setting they chose, from every step to never. A guard refuses passwords, payments and sign-ins in all of them, and sends or deletes only what was listed when the task started. Sites, modes and approvals are set only by a person in the popup or dashboard.",
    },
    tech: ["Firefox Extension", "TypeScript", "Node.js", "Model Context Protocol (MCP)", "Native Messaging", "Claude Code", "Codex"],
  },
  {
    id: 9,
    title: "Bayad: Split Bills, Track Money and Settle Up",
    demo: "https://bayad-na.vercel.app/",
    architecture: {
      src: BAYAD_ARCH,
      alt: "The phone app calls Next.js server actions on Vercel, which call Postgres functions in Supabase with row-level security to add spends with items, service charge and discount, split them, record payments with approvals, and track accounts, cards and recurring interest. Payment proofs, QR codes and receipts go to Supabase Storage, and Realtime refreshes open screens. pg_cron calls a cron endpoint that sends Bayad mo na! web push reminders and syncs a Bayad calendar to Google Calendar, which can also subscribe to a private calendar feed. It also adds recurring interest directly in the database. Spending reports download as Excel, CSV or PDF.",
    },
    tech: [
      "Next.js 16",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Web Push (PWA)",
      "Google Calendar API",
    ],
  },
  {
    id: 6,
    title: "Spend Master: Procurement Spend Analytics",
    github: "https://github.com/josephvillanueva/spend-master",
    demo: "https://spend-master-demo.netlify.app/",
    architecture: {
      src: SPEND_MASTER_ARCH,
      alt: "Generated transactions pass through role scoping into the dashboard, the analysis wizard, and the chat. Analysis falls back to local findings without AI, and an optional AI proxy only gets summaries and a small sample.",
    },
    tech: [
      "Product Prototype",
      "JavaScript",
      "Chart.js",
      "Role-based Access",
      "AI Findings (optional)",
    ],
  },
  {
    id: 7,
    title: "Fraud Master: Credit Memo Risk Review",
    demo: "https://fraud-master-demo.netlify.app/",
    architecture: {
      src: FRAUD_MASTER_ARCH,
      alt: "Generated credit memos are scored by a rules engine and routed to Investigate, Review, or Straight-through for reviewers. Case explanations pass through local masking before an optional AI proxy.",
    },
    tech: [
      "Product Prototype",
      "JavaScript",
      "Risk Scoring Rules",
      "Role-based Access",
      "AI Explanations (optional)",
    ],
  },
  {
    id: 10,
    title: "Galaw: Fitness, Fasting and Accountability on Your Phone",
    demo: "https://galaw-na.vercel.app/",
    status: "It's live and you can try it as a guest or sign in with Google\nCalendar sync and some phone parts are still being checked, and push reminders aren't on yet",
    architecture: {
      src: GALAW_ARCH,
      alt: "The phone PWA saves guest and account records to IndexedDB first. Signed-in updates pass through session-checked Next.js APIs to owner-scoped Supabase state and retry-safe receipts. Separate Google Calendar authorization uses server-encrypted credentials and a dedicated calendar, with daily watch maintenance. The reminder queue is implemented but production push is not configured. Community photos use private storage and expiring viewing leases.",
    },
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase",
      "Mobile-first PWA",
      "Adaptive Workouts",
      "Gym & Home Profiles",
      "Fasting & OMAD",
      "Badminton & CSV Import",
      "Private Community Sharing",
    ],
  },
  {
    id: 8,
    title: "Kain @everyone: Lunch QRs, Polls and Games",
    demo: "https://kain-everyone.vercel.app/",
    architecture: {
      src: KAIN_EVERYONE_ARCH,
      alt: "The phone app calls Next.js server actions on Vercel, which call Postgres functions in Supabase with row-level security, including an atomic claim so only one person gets each QR, lunch polls and plans, a private QR activity history and a notification inbox. Realtime pushes share and poll changes back to open screens. Chicken Run and Flappy Chicken are canvas games that work offline through the service worker, with weekly leaderboards whose ranked runs are replayed on the server before the score counts. pg_cron runs the 9:00 WFH auto-share, pays game rewards, deletes history after 12 months and calls a reminder endpoint that sends web push notifications.",
    },
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Web Push (PWA)",
    ],
  },
  {
    id: 11,
    title: "TWG Guide by Cartoonz: Community Guides & Tools",
    demo: "https://twg-guide-by-cartoonz.vercel.app/",
    description:
      "An independent community resource for The Wrestling Game, combining event walkthroughs, strategy guides, interactive calculators, a class-aware moveset planner, and community feedback",
    tech: [
      "Next.js 15",
      "React 19",
      "Supabase",
      "Event Guides",
      "AT & Finisher Calculators",
      "Moveset Maker",
      "Community Voting & Comments",
    ],
  },
  {
    id: 13,
    title: "Slotwise: Parking Lot Allocation & Fees",
    description:
      "Parking for drivers and the people who run the lots. Drivers find open slots and follow the fee on their phone, and owners see every lot, its money and its activity. It parks each vehicle in the closest open slot that fits its size and charges by time parked, with a flat first three hours, hourly rates by slot size, a daily rate and continuous stays.",
    architecture: {
      src: SLOTWISE_ARCH,
      alt: "Drivers find parking and open their ticket without signing in, while staff and owners sign in. All of them use a GraphQL endpoint built with Apollo Server 6 and Pothos, which checks the session and role. Parking and ticket services run each command in one transaction with the rows locked. Allocation and fee rules live in a pure domain layer, and TypeORM adapters with versioned migrations store the data in PostgreSQL. A separate export endpoint checks the owner's rights, makes Excel, CSV or JSON files, and records each export in the activity log. A demo edition has lower limits than the full one.",
    },
    tech: [
      "Next.js 16",
      "TypeScript",
      "GraphQL (Apollo Server 6)",
      "Pothos",
      "TypeORM",
      "PostgreSQL",
      "Chakra UI",
      "Vitest",
    ],
  },
  {
    id: 14,
    title: "Roomledger: Hotel Room Inventory",
    description:
      "A room inventory for small hotels. Add, edit and remove rooms with validated rates and capacity, filter by type and availability, search by room number, and see totals at a glance. Export the list to Excel or CSV. Data stays in the browser.",
    architecture: {
      src: ROOMLEDGER_ARCH,
      alt: "OnPush Angular components talk to a signal-based RoomStore, which uses pure domain functions for rules, filters and counts, and saves through a storage port with a versioned key, a localStorage adapter with an in-memory fallback, and a backup of corrupt data. Excel, CSV and JSON files are made in the browser, and only the JSON backup can be loaded back in.",
    },
    tech: [
      "Angular 22",
      "TypeScript",
      "Signals",
      "Reactive Forms",
      "Vitest",
    ],
  },
  {
    id: 15,
    title: "Inkwell: Posts Board on the MEAN Stack",
    demo: "https://inkwell-josephvillanueva.vercel.app/",
    description:
      "A posts board with an Angular client and an Express and MongoDB REST API. Posts can be created, edited, deleted and paged, with validation on both ends and a warning before you overwrite someone else's edit. The live demo keeps your posts in your own browser.",
    architecture: {
      src: INKWELL_ARCH,
      alt: "Angular pages use a signal list store and a typed PostsApi with an error interceptor to call an Express 5 API with Helmet, CORS, rate limits, request ids and timeouts. A Zod-validated router calls a PostsService over a repository interface backed by Mongoose, with an in-memory twin for tests. A shared package holds the Post contract and validation limits for both sides.",
    },
    tech: [
      "Angular 22",
      "Angular Material",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Mongoose",
      "Zod",
      "Vitest",
    ],
  },
  {
    id: 1,
    title: "Backlog Board: TanStack Query Demo",
    github: "https://github.com/josephvillanueva/react-query",
    demo: "https://react-query-josephvillanueva.vercel.app/",
    architecture: {
      src: BACKLOG_BOARD_ARCH,
      alt: "React components call query hooks, which patch the QueryClient cache and call a simulated API that saves to localStorage. Failed saves roll the cache back and raise a toast.",
    },
    tech: [
      "React 19",
      "TypeScript",
      "TanStack Query",
      "Optimistic Updates",
      "Vite",
    ],
  },
  {
    id: 2,
    title: "Playible: Next-Gen Fantasy Sports on NEAR",
    // The product has shut down and its site and app no longer resolve, so
    // the card says so instead of linking to dead pages.
    status: "It already shut down, so the app and site aren't online anymore",
    tech: [
      "React.js",
      "Node.js",
      "GraphQL",
      "Tailwind CSS",
      "Blockchain - NEAR Protocol",
      "Postman",
    ],
  },
  {
    id: 3,
    title: "AI Object Detector",
    github: "https://github.com/josephvillanueva/ai-object-detector",
    demo: "https://ai-object-detector-josephvillanueva.vercel.app/",
    architecture: {
      src: OBJECT_DETECTOR_ARCH,
      alt: "Webcam frames feed a detection loop that runs COCO-SSD through TensorFlow.js in the browser and draws boxes on a canvas overlay. Only the page and the model weights are downloaded.",
    },
    tech: ["Next.js 15", "React 19", "TensorFlow.js", "COCO-SSD", "Tailwind CSS"],
  },
  {
    id: 4,
    title: "GIPHY Clone",
    github: "https://github.com/josephvillanueva/giphy-clone",
    demo: "https://giphy-clone.vercel.app/",
    architecture: {
      src: GIPHY_CLONE_ARCH,
      alt: "React Router renders pages that load data through a useGiphy hook and the GIPHY API. Favorites live in a shared context and are saved to localStorage.",
    },
    tech: ["React 18", "Vite", "React Router", "Tailwind CSS", "GIPHY API"],
  },
  {
    id: 5,
    title: "Recipe Randomizer",
    github: "https://github.com/josephvillanueva/RecipeRandomizerNext",
    demo: "https://recipe-randomizer-next.vercel.app/",
    architecture: {
      src: RECIPE_RANDOMIZER_ARCH,
      alt: "The browser calls two Next.js API routes on Vercel. A shared helper adds the API key and calls the Spoonacular API, and recipe photos go through the Next.js image optimizer.",
    },
    tech: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "API Routes",
      "Tailwind CSS",
      "Spoonacular API",
    ],
  },
  {
    id: 18,
    title: "Tambayan: Group Chat for Friends and AIs",
    tech: ["Next.js 16", "React 19", "Supabase", "PostgreSQL", "MCP"],
    status: "I'm still building this one and it's invite only, so there's no public link yet",
  },
];
