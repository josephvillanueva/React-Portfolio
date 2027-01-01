import { useSyncExternalStore } from "react";

export const EGGS = ["bayad", "bantay", "sapi", "kain", "galaw", "tambayan", "tanaw", "desensitizer", "spend", "fraud", "slotwise", "roomledger", "inkwell", "twg"];
const KEY = "mascots-found";
const listeners = new Set();
let found = new Set();
try {
  found = new Set(JSON.parse(localStorage.getItem(KEY) || "[]").filter((name) => EGGS.includes(name)));
} catch {
  // Storage unavailable or changed by hand: start the hunt again.
}
let playing = null;
let snapshot = { found: found.size, total: EGGS.length, playing };

const publish = () => {
  snapshot = { found: found.size, total: EGGS.length, playing };
  listeners.forEach((notify) => notify());
};

export const playEgg = (name) => {
  if (!EGGS.includes(name)) return;
  const isNew = !found.has(name);
  found.add(name);
  playing = { name, isNew, id: (playing?.id ?? 0) + 1 };
  try {
    localStorage.setItem(KEY, JSON.stringify([...found]));
  } catch {
    // The count then lasts for this visit only.
  }
  publish();
};
export const stopEgg = () => {
  playing = null;
  publish();
};

const subscribe = (notify) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};
export const useEggs = () => useSyncExternalStore(subscribe, () => snapshot);
