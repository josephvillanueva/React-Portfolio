const videos = import.meta.glob("../assets/films/*.mp4", { eager: true, query: "?url", import: "default" });
const covers = import.meta.glob("../assets/films/*.webp", { eager: true, import: "default" });

const film = (slug, title, about, note) => [slug, {
  src: videos[`../assets/films/${slug}.mp4`],
  poster: covers[`../assets/films/${slug}.webp`],
  title,
  about,
  note,
}];

// Short videos of the real app with made-up data. They have music and no talking.
export const films = Object.fromEntries([
  film("bantay", "From sold out to in stock", "Someone stops refreshing a shoe page and lets Bantay watch it\nThen the message comes when it's back", "31 seconds, with music\nThe shop is made up"),
  film("sapi", "The same click, forty times", "Add the steps once, then press Start\nMove the mouse and it stops", "31 seconds, with music\nThe page in it is made up"),
  film("kain", "One free lunch, two people", "Someone's working from home so their lunch gets shared\nAn officemate claims it", "30 seconds, with music"),
  film("bayad", "One dinner, all settled", "Whoever paid adds the bill\nA friend pays their share and it gets confirmed", "33 seconds, with music"),
  film("desensitizer", "One file, cleaned up", "It finds the names and numbers\nA person checks them before the copy gets saved", "36 seconds, with music\nIt can miss things, so the check matters"),
  film("slotwise", "The whole trip in 41 seconds", "A driver finds the car and pays on the phone\nThe owner sees it on the other side, then exports it to Excel", "It has music\nPayments are simulated"),
  film("galaw", "45 minutes, but you only have 20", "You change the time and it fits the workout again\nIt shows what it cut, and your rest stays the same", "34 seconds, with music"),
  film("inkwell", "One short post", "Someone writes it\nA reader opens the page and it's at the top", "26 seconds, with music"),
  film("roomledger", "Got a room?", "The front desk checks what's free\nThen marks one as taken and exports the list to Excel", "31 seconds, with music"),
]);

// The heading of the box for products that have a video but no demo to tap.
export const filmOnly = {
  galaw: { title: "Only 20 minutes?", highlight: "It fits the workout in" },
  inkwell: { title: "Write a short one,", highlight: "that's it" },
  roomledger: { title: "Someone needs a room,", highlight: "so what's free?" },
};
