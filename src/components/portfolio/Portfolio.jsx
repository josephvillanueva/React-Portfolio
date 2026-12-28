import React, { useEffect, useRef, useState } from "react";
import "./portfolio.css";
import { IoChevronBack, IoChevronForward, IoClose, IoPause, IoPlay } from "react-icons/io5";
import { useReducedMotion } from "framer-motion";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import PLAYIBLE from "../../assets/portfolio1.jpg";
import OBJECT_DETECTOR from "../../assets/ai-object-detector.jpg";
import GIPHY_CLONE from "../../assets/giphy-clone.jpg";
import RECIPE_RANDOMIZER from "../../assets/recipe-randomizer.jpg";
import BACKLOG_BOARD from "../../assets/backlog-board.jpg";
import SPEND_MASTER from "../../assets/spend-master.jpg";
import FRAUD_MASTER from "../../assets/fraud-master.jpg";
import KAIN_EVERYONE from "../../assets/kain-everyone-screens.webp";
import BAYAD from "../../assets/bayad-screens.webp";
import GALAW from "../../assets/galaw-preview.webp";
import NWG_GUIDE from "../../assets/nwg-guide-preview.webp";
import DESENSITIZER from "../../assets/desensitizer-screen.webp";
import SAPI from "../../assets/sapi-screen.webp";
import BANTAY from "../../assets/bantay-screen.webp";
import SLOTWISE from "../../assets/slotwise-screen.webp";
import ROOMLEDGER from "../../assets/roomledger.jpg";
import INKWELL from "../../assets/inkwell.jpg";
import BACKLOG_BOARD_ARCH from "../../assets/architecture/backlog-board.svg";
import OBJECT_DETECTOR_ARCH from "../../assets/architecture/ai-object-detector.svg";
import GIPHY_CLONE_ARCH from "../../assets/architecture/giphy-clone.svg";
import RECIPE_RANDOMIZER_ARCH from "../../assets/architecture/recipe-randomizer.svg";
import SPEND_MASTER_ARCH from "../../assets/architecture/spend-master.svg";
import FRAUD_MASTER_ARCH from "../../assets/architecture/fraud-master.svg";
import KAIN_EVERYONE_ARCH from "../../assets/architecture/kain-everyone.svg";
import BAYAD_ARCH from "../../assets/architecture/bayad.svg";
import GALAW_ARCH from "../../assets/architecture/galaw.svg";
import SAPI_ARCH from "../../assets/architecture/sapi.svg";
import BANTAY_ARCH from "../../assets/architecture/bantay.svg";
import SLOTWISE_ARCH from "../../assets/architecture/slotwise.svg";
import ROOMLEDGER_ARCH from "../../assets/architecture/roomledger.svg";
import INKWELL_ARCH from "../../assets/architecture/inkwell.svg";
import SectionHeader from "../sectionHeader/SectionHeader";
import Mascot from "../mascot/Mascot";

const projects = [
  {
    id: 12,
    image: DESENSITIZER,
    imageAlt: "Desensitizer screenshot with made-up findings: names and organizations listed with a decision, confidence and replacement token",
    title: "Desensitizer: Local Document Privacy & AI Governance",
    github: "https://github.com/josephvillanueva/Desensitizer",
    description:
      "Two Windows applications that combine local rules and model review to tokenize identifying information while preserving business rules and table context for later analysis. Encrypted projects keep mapping decisions and support token rehydration.",
    status: "Experimental desktop tools. Human review is required, not an anonymity or compliance guarantee.",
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
    image: SAPI,
    mascot: "sapi",
    imageAlt: "Sapi settings with a sample list of steps, and the small card showing the running profile and a Stop button",
    title: "Sapi: Safer Mouse & Keyboard Automation",
    // The repository is private; the download includes this build's source.
    download: "https://github.com/josephvillanueva/React-Portfolio/releases/download/sapi-1.0.9/Sapi-1.0.9-portable.zip",
    description:
      "A Windows app that repeats clicks, scrolls, keys and scripts from named profiles. It records a scroll as you do it, can require the right window before every click, and stops when you move the mouse. Includes schedules, stop alerts, dry runs, a command line and built-in help.",
    status: "Built on Move Mouse, an open-source app by sw3103.",
    architecture: {
      src: SAPI_ARCH,
      alt: "The main card, tray and command line start or stop a run loop on Windows. Named profiles and schedules supply its steps. Before each click or key press, safety checks confirm the target window and that the user has not taken over, and screen checks can wait for a color or image. The run state goes to a log and an optional read-only phone page.",
    },
    tech: ["C#", "WPF", ".NET Framework", "Windows API", "PowerShell Tests", "Tailscale"],
  },
  {
    id: 17,
    image: BANTAY,
    mascot: "bantay",
    imageAlt: "Bantay with a made-up desk lamp script: its price trigger is met, stock is being watched and a voucher can't be read, and it sends a Telegram message when any trigger is met",
    title: "Bantay: Web Page Tracking & Alerts",
    // The code lives in a private repository, so the card has no source link.
    description:
      "Right-click any text or number in Firefox to follow it, then get an alert when it changes, appears or passes a limit. Alerts go to Telegram, Discord, Slack, ntfy or any web address, and are saved and retried after an outage. Includes reminders, quiet hours, alerts from other apps, a test mode, AI routine starts and built-in help.",
    architecture: {
      src: BANTAY_ARCH,
      alt: "A Firefox extension opens due pages in the background and sends the tracked parts to a Python service that answers only on the same computer. Its rules decide when an alert is new, and a queue saved to disk sends it to the chosen channel with retries. An alert can also start a Claude routine the user turned on. Trackers, state and tokens stay in local files.",
    },
    tech: ["Firefox Extension", "JavaScript", "Python", "Local HTTP API", "Telegram Bot API", "Claude Code"],
  },
  {
    id: 9,
    image: BAYAD,
    mascot: "bayad",
    imageAlt: "Three Bayad phone screens with sample data: a group and its members, the balance summary, and spending by category",
    title: "Bayad: Split Bills, Track Money and Settle Up",
    // The code lives in a private repository, so the card has no View Code
    // button.
    demo: "https://bayad-na.vercel.app/",
    architecture: {
      src: BAYAD_ARCH,
      alt: "The phone app calls Next.js server actions on Vercel, which call Postgres functions in Supabase with row-level security to add spends with items, service charge and discount, split them, record payments with approvals, and track accounts, cards and recurring interest. Payment proofs, QR codes and receipts go to Supabase Storage, and Realtime refreshes open screens. pg_cron calls a cron endpoint that sends Bayad mo na! web push reminders, awards recurring interest and syncs a Bayad calendar to Google Calendar, which can also subscribe to a private calendar feed.",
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
    image: SPEND_MASTER,
    imageAlt: "Spend Master dashboard with a plum header, total spend as the headline and the split by business unit",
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
    image: FRAUD_MASTER,
    imageAlt: "Fraud Master case queue on a dark screen, with credit memos ranked by risk score",
    title: "Fraud Master: Credit Memo Risk Review",
    // The code lives in a private repository, so the card has no source link.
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
    image: GALAW,
    mascot: "galaw",
    imageAlt: "Galaw Today screen with the daily workout card, weekly progress and morning routine",
    title: "Galaw: Fitness, Fasting and Accountability on Your Phone",
    // The code lives in a private repository, so the card links only to the app.
    demo: "https://galaw-na.vercel.app/",
    status: "Live with guest mode and Google sign-in. Calendar authorization is verified; appointment synchronization and phone flows remain under validation. Push reminders are not configured.",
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
    image: KAIN_EVERYONE,
    mascot: "kain",
    imageAlt: "Three Kain @everyone phone screens with sample data: a lunch group poll, the ranch of shared QR codes, and the games list",
    title: "Kain @everyone: Lunch QRs, Polls and Games",
    // The code lives in a private repository, so the card links only to the app.
    demo: "https://kain-everyone.vercel.app/",
    architecture: {
      src: KAIN_EVERYONE_ARCH,
      alt: "The phone app calls Next.js server actions on Vercel, which call Postgres functions in Supabase with row-level security, including an atomic claim so only one person gets each QR, lunch polls and plans, a private QR activity history and a notification inbox. Realtime pushes share and poll changes back to open screens. Chicken Run and Flappy Chicken are canvas games that work offline through the service worker, with weekly leaderboards whose scores are checked in the database. pg_cron runs the 9:00 WFH auto-share, pays game rewards, deletes history after 12 months and calls a reminder endpoint that sends web push notifications.",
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
    image: NWG_GUIDE,
    title: "NWG Guide by Cartoonz: Community Guides & Tools",
    demo: "https://nwg-guide-by-cartoonz.vercel.app/",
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
    image: SLOTWISE,
    imageAlt: "Slotwise screenshot of a parking lot seen from above, with parked cars in their bays and the nearest open slot highlighted in yellow",
    title: "Slotwise: Parking Lot Allocation & Fees",
    // The code lives in a private repository, so the card has no source link.
    description:
      "An operator console for parking lots with several entrances. It parks each vehicle in the closest open slot that fits its size and charges by time parked, with a flat first three hours, hourly rates by slot size, a daily rate and continuous stays.",
    architecture: {
      src: SLOTWISE_ARCH,
      alt: "Next.js pages call the GraphQL endpoint through Apollo Client. Apollo Server 5 checks the session cookie and validated config, and thin resolvers call a ParkingService that runs each command in one transaction with slot rows locked. Allocation and fee rules live in a pure domain layer, and TypeORM adapters with versioned migrations store the data in PostgreSQL.",
    },
    tech: [
      "Next.js 15",
      "TypeScript",
      "GraphQL (Apollo Server 5)",
      "TypeGraphQL",
      "TypeORM",
      "PostgreSQL",
      "Chakra UI",
      "Vitest",
    ],
  },
  {
    id: 14,
    image: ROOMLEDGER,
    imageAlt: "Roomledger with the headline 3 of 5 rooms free right now, a bar showing room status, and a table of rooms with rates and amenities",
    title: "Roomledger: Hotel Room Inventory",
    // The code lives in a private repository, so the card has no source link.
    description:
      "A room inventory for small hotels. Add, edit and remove rooms with validated rates and capacity, filter by type and availability, search by room number, and see totals at a glance. Data stays in the browser.",
    architecture: {
      src: ROOMLEDGER_ARCH,
      alt: "OnPush Angular components talk to a signal-based RoomStore, which uses pure domain functions for rules, filters and counts, and saves through a storage port with a versioned key, a localStorage adapter with an in-memory fallback, and a backup of corrupt data.",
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
    image: INKWELL,
    imageAlt: "Inkwell showing the latest posts as a reading page, with serif titles and dates beside each post",
    title: "Inkwell: Posts Board on the MEAN Stack",
    // The code lives in a private repository, so the card has no source link.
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
    image: BACKLOG_BOARD,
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
    image: PLAYIBLE,
    title: "Playible: Next-Gen Fantasy Sports on NEAR",
    // The product has shut down and its site and app no longer resolve, so
    // the card says so instead of linking to dead pages.
    status: "Product shut down. The app and site are no longer online.",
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
    image: OBJECT_DETECTOR,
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
    image: GIPHY_CLONE,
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
    image: RECIPE_RANDOMIZER,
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
];

const ArchitectureDialog = ({ project, onClose }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  return (
    // A click on the backdrop lands on the dialog element itself; Escape and
    // the close button are the keyboard routes, so this needs no key handler.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialogRef}
      className="architecture_dialog"
      aria-labelledby="architecture-title"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      {project && (
        <div className="architecture_dialog-body">
          <div className="architecture_dialog-head">
            <h3 id="architecture-title">{project.title}: architecture</h3>
            <button
              type="button"
              className="architecture_dialog-close"
              onClick={onClose}
              aria-label="Close"
            >
              <IoClose aria-hidden="true" />
            </button>
          </div>
          <p className="architecture_dialog-hint">
            Scroll sideways to see the whole diagram.
          </p>
          <div className="architecture_dialog-scroll">
            <img
              src={project.architecture.src}
              alt={project.architecture.alt}
            />
          </div>
        </div>
      )}
    </dialog>
  );
};

const Portfolio = () => {
  const [archProject, setArchProject] = useState(null);
  const [swiper, setSwiper] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!swiper || swiper.destroyed) return;
    if (reducedMotion === false && !isPaused && !isHovered && !isFocused && !archProject) {
      swiper.autoplay.start();
    } else {
      swiper.autoplay.stop();
    }
  }, [swiper, reducedMotion, isPaused, isHovered, isFocused, archProject]);

  return (
    <section id="portfolio">
      <SectionHeader
        eyebrow="More builds"
        title="Portfolio"
        lead="Demos, tools and experiments, with architecture diagrams and code where available."
      />

      <div className="container portfolio_carousel">
        <div className="portfolio_carousel-controls" aria-label="Project carousel controls">
          <p aria-live={isPaused ? "polite" : "off"}>Project {activeIndex + 1} of {projects.length}</p>
          <button type="button" className="portfolio_carousel-arrow" onClick={() => { swiper?.slidePrev(); setIsPaused(true); }} aria-label="Previous projects" title="Previous projects"><IoChevronBack aria-hidden="true" /></button>
          {!reducedMotion && <button type="button" className="btn portfolio_carousel-toggle" onClick={() => setIsPaused(value => !value)} aria-label={isPaused ? "Play carousel" : "Pause carousel"} title={isPaused ? "Play carousel" : "Pause carousel"}><span className={`icon_swap${isPaused ? " is-on" : ""}`} aria-hidden="true"><IoPause /><IoPlay /></span></button>}
          <button type="button" className="portfolio_carousel-arrow" onClick={() => { swiper?.slideNext(); setIsPaused(true); }} aria-label="Next projects" title="Next projects"><IoChevronForward aria-hidden="true" /></button>
        </div>
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false); }}
        >
        <Swiper
          className="portfolio_container"
          modules={[A11y, Autoplay, Keyboard]}
          onSwiper={setSwiper}
          onSlideChange={instance => setActiveIndex(instance.realIndex)}
          slidesPerView={1}
          spaceBetween={24}
          breakpoints={{ 800: { slidesPerView: 2, spaceBetween: 32 } }}
          loop
          speed={reducedMotion ? 0 : 600}
          autoplay={{ enabled: false, delay: 7000, disableOnInteraction: false }}
          keyboard={{ enabled: true, onlyInViewport: true }}
          a11y={{ containerMessage: "Portfolio projects", containerRoleDescriptionMessage: "carousel", itemRoleDescriptionMessage: "project", wrapperLiveRegion: false }}
        >
        {projects.map((project) => {
          const { id, image, imageAlt, mascot, title, github, demo, download, tech, architecture, status, description } =
            project;
          return (
            <SwiperSlide key={id} className="portfolio_slide">
            <article className="portfolio_item">
              <div className="portfolio_item_content">
                <div className="portfolio_item-image">
                  <img src={image} alt={imageAlt || title} loading="lazy" />
                  {mascot && <Mascot name={mascot} />}
                </div>
              </div>
              <div className="portfolio_item_container">
                <h3>{title}</h3>
                {description && <p className="portfolio_description">{description}</p>}
                <div className="portfolio_tech">
                  {tech.map((techItem, index) => (
                    <div key={index} className="portfolio_tech_background">
                      <div className="portfolio_tech_item">{techItem}</div>
                    </div>
                  ))}
                </div>
                <div className="portfolio_item-cta">
                  {github && (
                    <a
                      href={github}
                      className="btn"
                      target="_blank"
                      rel="noreferrer"
                    >
                      View Code
                    </a>
                  )}
                  {architecture && (
                    <button
                      type="button"
                      className="btn"
                      onClick={() => setArchProject(project)}
                    >
                      Architecture
                    </button>
                  )}
                  {demo && (
                    <a
                      href={demo}
                      className="btn btn-primary"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo
                    </a>
                  )}
                  {download && (
                    <a href={download} className="btn btn-primary">
                      Download
                    </a>
                  )}
                  {status && <p className="portfolio_status">{status}</p>}
                </div>
              </div>
            </article>
            </SwiperSlide>
          );
        })}
        </Swiper>
        </div>
      </div>

      <ArchitectureDialog
        project={archProject}
        onClose={() => setArchProject(null)}
      />
    </section>
  );
};

export default Portfolio;
