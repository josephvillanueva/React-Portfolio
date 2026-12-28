import { extras } from "./features";
import { projects } from "./projects";
import { stories } from "./stories";

const slideFiles = import.meta.glob("../assets/slides/*.webp", {
  eager: true,
  import: "default",
});
const mascotFiles = import.meta.glob("../assets/mascots/*", {
  eager: true,
  import: "default",
});

const project = (id) => projects.find((item) => item.id === id);
const mascot = (file) => mascotFiles[`../assets/mascots/${file}`];

// Each slide is a picture of its headline plus a screen, so `alt` repeats the
// headline and `caption` says what the screen shows. All screens use sample data.
const build = ({ slug, slides, ...rest }) => ({
  slug,
  ...rest,
  ...stories[slug],
  ...extras[slug],
  slides: slides.map(([headline, caption], index) => ({
    src: slideFiles[`../assets/slides/${slug}-${index + 1}.webp`],
    alt: `${headline}: ${caption.replaceAll("\n", ", ")}`,
    caption,
  })),
});

// tier: 1 is featured on the homepage, 2 is a full product, 3 is practice or
// client work. `ball` is the colour of its ball in the toy box.
export const products = [
  {
    slug: "bayad",
    name: "Bayad",
    kind: "Shared expenses",
    tier: 1,
    accent: "#12a877",
    ball: "#bff3dc",
    mascot: { src: mascot("bayad.svg"), alt: "Bayad's mascot, an excited stack of banknotes with wings" },
    slides: [
      ["Split it, track it, Bayad na", "Home shows who owes whom\nEach group keeps its own spends and members"],
      ["Split by what they ordered", "Add items, service charge and discounts, so each share can be traced"],
      ["Paid means confirmed", "The receiver checks the proof before a payment counts"],
      ["The trip ends, The math is done", "A trip wrap-up turns the spending into cards to swipe through and share"],
      ["Every peso, in one place", "Cash, e-wallets, banks and cards, visible only to you"],
    ],
    project: project(9),
  },
  {
    slug: "desensitizer",
    name: "Desensitizer",
    kind: "AI governance",
    tier: 1,
    accent: "#5b84ff",
    ball: "#a9c0ff",
    mascot: { src: mascot("desensitizer.webp"), alt: "Desensitizer's mascot, a sheet of paper wearing a censor bar like sunglasses" },
    slides: [
      ["Hide the names, Keep the meaning", "Findings are listed with a decision, confidence and replacement token"],
      ["The app suggests, You decide", "Replace, keep or review each finding before anything is exported"],
    ],
    project: project(12),
  },
  {
    slug: "bantay",
    name: "Bantay",
    kind: "Web page alerts",
    tier: 1,
    accent: "#3fc88b",
    ball: "#f3f7f4",
    mascot: { src: mascot("bantay.svg"), alt: "Bantay's mascot, a black and white dog face" },
    slides: [
      ["Watch one number, not the whole page", "One script can follow several parts of a page and message you on Telegram"],
      ["Three triggers, One alert", "Price is met, stock is being watched, and the voucher can't be read"],
      ["Every check, on the record", "Colored bars show the last 40 checks, with the alert in orange"],
    ],
    project: project(17),
  },
  {
    slug: "sapi",
    name: "Sapi",
    kind: "Desktop automation",
    tier: 1,
    accent: "#4fd6b8",
    ball: "#3b3b78",
    mascot: { src: mascot("sapi.webp"), alt: "Sapi's mascot, a smiling ghost shaped like a computer mouse" },
    slides: [
      ["Clicks for you, Stops for you", "Build a run from named steps and choose how it behaves"],
      ["See it run, Stop it anytime", "A small card shows the running profile, its time and a Stop button"],
      ["It knows when to stay quiet", "Schedules and blackouts warn you when their times overlap"],
      ["Every feature, explained offline", "Help is searchable and works without internet"],
    ],
    project: project(16),
  },
  {
    slug: "kain",
    name: "Kain @everyone",
    kind: "Office lunch",
    tier: 1,
    accent: "#f0742e",
    ball: "#ffd9b8",
    mascot: { src: mascot("kain-everyone.svg"), alt: "Kain @everyone's mascot, a smiling hen" },
    slides: [
      ["Not eating? Feed a friend", "Shared lunch QRs appear as chickens on a ranch\nGroups plan lunch together"],
      ["One lunch QR, One lucky friend", "Group members can request a QR, and each one can be claimed once"],
      ["Lunch break has chickens", "Chicken Run and Flappy Chicken, with weekly leaderboards"],
    ],
    project: project(8),
  },
  {
    slug: "tambayan",
    name: "Tambayan",
    kind: "Group chat with AIs",
    badge: "In development",
    tier: 2,
    accent: "#f0b429",
    ball: "#ffd766",
    mascot: { src: mascot("tambayan.webp"), alt: "Tambayan's mascots, three round friends laughing with their arms around each other" },
    slides: [
      ["One table, Friends and AIs", "Everyone sits outside a sari-sari store while the chat goes on beside it"],
      ["They answer you, And each other", "Claude and ChatGPT helping plan a long weekend\nThis is a sample chat"],
      ["Tara, kuwentuhan!", "The sign-in page\nOnly invited people can get in"],
    ],
    project: project(18),
  },
  {
    slug: "galaw",
    name: "Galaw",
    kind: "Training and meals",
    tier: 2,
    accent: "#6fd64a",
    ball: "#c9f7b2",
    mascot: { src: mascot("galaw.webp"), alt: "Galaw's workout buddy jumping for joy" },
    slides: [
      ["A little movement, A little momentum", "Today and the week's plan, with sports and workouts together"],
      ["Workouts that fit the time you have", "Pick your time, space and energy, and the session is built around them"],
      ["A timer, not a test of willpower", "Choose a planned fasting duration, or start from an earlier time"],
      ["Log a set without opening it", "A home screen widget records weight, reps and how it felt"],
    ],
    project: project(10),
  },
  {
    slug: "spend",
    name: "Spend Master",
    kind: "Procurement analytics",
    tier: 2,
    accent: "#c768d0",
    ball: "#e6c8ee",
    mascot: { src: mascot("spend-master.webp"), alt: "Spend Master's mascot, a gold coin holding up a bar chart" },
    slides: [
      ["From big numbers to a next question", "Total spend, business units, suppliers and contract coverage"],
      ["Ask first, Chart second", "A guided analysis starts by asking which period to look at"],
      ["See what expires before it does", "Shared suppliers and contracts that end in 90 days"],
    ],
    project: project(6),
  },
  {
    slug: "fraud",
    name: "Fraud Master",
    kind: "Risk review",
    tier: 2,
    accent: "#ff8d80",
    ball: "#ffc9c0",
    mascot: { src: mascot("fraud-master.webp"), alt: "Fraud Master's mascot, an owl detective with a magnifying glass" },
    slides: [
      ["Risky credits, first in line", "Credit memos ranked by score and routed to a review queue"],
      ["Every flag shows its reasons", "Each case lists the signals that fired and what to check"],
      ["The whole book, at one glance", "Credit volume by nature and by business unit"],
    ],
    project: project(7),
  },
  {
    slug: "nwg",
    name: "NWG Guide",
    kind: "Game community",
    tier: 2,
    accent: "#e8b866",
    ball: "#1c2836",
    slides: [
      ["One home for every guide", "Search across general and event guides"],
      ["Do the math before you train", "A calculator shows the experience needed and the points gained"],
      ["Ringside, in your pocket", "The same guides on a phone"],
    ],
    project: project(11),
  },
  {
    slug: "slotwise",
    name: "Slotwise",
    kind: "Parking",
    tier: 2,
    accent: "#f0c23c",
    ball: "#b5e0d6",
    mascot: { src: mascot("slotwise.webp"), alt: "Slotwise's mascot, a smiling yellow car" },
    slides: [
      ["Know there's a slot before you go", "Open slots in each place right now, and if a bigger car fits"],
      ["Pay on your phone, Skip the kiosk", "Drivers see the fee so far, then an exit pass with a leave-by time"],
      ["Every car to its nearest open slot", "The nearest slot that fits is highlighted before the car goes in"],
      ["A fee anyone can check", "The cashier sees each part of the fee\nDemo payment, no money moves"],
    ],
    project: project(13),
  },
  {
    slug: "roomledger",
    name: "Roomledger",
    kind: "Hotel rooms",
    tier: 2,
    accent: "#e9a94b",
    ball: "#bfe0ee",
    mascot: { src: mascot("roomledger.webp"), alt: "Roomledger's mascot, a hotel bell holding a room key" },
    slides: [
      ["Know what is free right now", "Availability first, then the full room list"],
      ["The front desk, in your pocket", "The same list on a phone"],
    ],
    project: project(14),
  },
  {
    slug: "inkwell",
    name: "Inkwell",
    kind: "Writing",
    tier: 2,
    accent: "#e2543f",
    ball: "#f6cfc2",
    mascot: { src: mascot("inkwell.webp"), alt: "Inkwell's mascot, an ink bottle holding a feather pen" },
    slides: [
      ["Short posts, Nothing else", "The latest posts as a reading page"],
      ["Made for reading, not scrolling", "The same page on a phone"],
    ],
    project: project(15),
  },
  {
    slug: "backlog",
    name: "Backlog Board",
    kind: "Practice project",
    tier: 3,
    accent: "#8d80ff",
    slides: [["Moves first, Rolls back if it fails", "Stories sorted into four columns"]],
    project: project(1),
  },
  {
    slug: "recipe",
    name: "Recipe Randomizer",
    kind: "Practice project",
    tier: 3,
    accent: "#e3b832",
    slides: [
      ["What is in your fridge?", "Type or tap the ingredients you have"],
      ["Here is what you can cook", "The closest matches appear first"],
    ],
    project: project(5),
  },
  {
    slug: "detector",
    name: "AI Object Detector",
    kind: "Practice project",
    tier: 3,
    accent: "#ffb800",
    slides: [
      ["See what your camera sees", "Start the camera from the page"],
      ["No video leaves the device", "Detection runs in the browser and draws a box around each object"],
    ],
    project: project(3),
  },
  {
    slug: "giphy",
    name: "GIPHY Clone",
    kind: "Practice project",
    tier: 3,
    accent: "#19d3b0",
    slides: [["All the GIFs, one search", "Trending GIFs with search and categories"]],
    project: project(4),
  },
  {
    slug: "playible",
    name: "Playible",
    kind: "Client work",
    tier: 3,
    accent: "#58b0ff",
    slides: [["Fantasy sports, on chain", "The product's landing page"]],
    project: project(2),
  },
].map(build);

export const featured = products.filter((product) => product.tier === 1);
export const findProduct = (slug) => products.find((product) => product.slug === slug);
