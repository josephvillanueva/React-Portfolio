const files = import.meta.glob("../assets/mascots/*", { eager: true, import: "default" });

// Every mascot has one picture per mood, saved as <product>-<mood>.
export const MOODS = ["happy", "thinking", "oops", "cheer", "surprised", "sleepy"];

const WHO = {
  bayad: "a stack of banknotes with wings",
  desensitizer: "a sheet of paper wearing a censor bar like sunglasses",
  bantay: "a black and white dog",
  tanaw: "an orange cat in a purple explorer hat",
  sapi: "a ghost shaped like a computer mouse",
  kain: "a hen",
  tambayan: "three round friends huddled together",
  galaw: "a workout buddy in a green shirt",
  spend: "a gold coin with a bar chart on it",
  fraud: "an owl detective with a monocle",
  slotwise: "a yellow car",
  roomledger: "a hotel bell with a room key",
  inkwell: "an ink bottle with a feather pen",
  twg: "a guide book wearing a wrestling mask",
};
const FEELING = { happy: "smiling", thinking: "thinking", oops: "worried", cheer: "cheering", surprised: "surprised", sleepy: "sleepy" };

export const hasMascot = (slug) => slug in WHO;
export const mascotSrc = (slug, mood = "happy") =>
  files[`../assets/mascots/${slug}-${mood}.webp`] ?? files[`../assets/mascots/${slug}-${mood}.svg`];
export const mascotAlt = (slug, mood = "happy") => `${WHO[slug]}, ${FEELING[mood]}`;
