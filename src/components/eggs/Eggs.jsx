import { useEffect, useRef } from "react";
import { mascotSrc } from "../../data/mascots";
import { findProduct } from "../../data/products";
import { EGGS, playEgg, stopEgg, useEggs } from "./useEggs";
import "./eggs.css";

const LINES = {
  bayad: "Bayad na!",
  bantay: "Arf! Arf!",
  tanaw: "I see you!",
  sapi: "You moved the mouse, so I stopped",
  kain: "Kain na, everyone!",
  galaw: "Isa pa!",
  tambayan: "Tara, kuwentuhan!",
  desensitizer: "Shh, no names",
  spend: "Saan napunta ang pera?",
  fraud: "Hmm, let me check that",
  slotwise: "Beep beep, may slot pa!",
  roomledger: "Ding! May bakante pa",
  inkwell: "Dear diary...",
  twg: "Read before you wrestle",
};
// The rest cheer.
const MOODS = { sapi: "surprised", desensitizer: "thinking", fraud: "thinking", inkwell: "sleepy" };
const RAIN = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  animationDelay: `${((i * 13) % 22) * 0.07}s`,
  "--turn": `${((i * 53) % 90) - 45}deg`,
}));

// Type a product's name (outside a text field) and its mascot turns up.
export default function Eggs() {
  const { playing, found, total } = useEggs();
  const ghost = useRef(null);

  useEffect(() => {
    let typed = "";
    const onKey = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.key.length !== 1) return;
      if (event.target.closest?.("input, textarea, select, [contenteditable]")) return;
      typed = (typed + event.key.toLowerCase()).slice(-12);
      const name = EGGS.find((egg) => typed.endsWith(egg));
      if (name) {
        typed = "";
        playEgg(name);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setTimeout(stopEgg, 4200);
    return () => clearTimeout(timer);
  }, [playing]);

  // The Sapi ghost follows the pointer.
  useEffect(() => {
    if (playing?.name !== "sapi") return undefined;
    const follow = (event) => {
      if (ghost.current) ghost.current.style.translate = `${event.clientX + 18}px ${event.clientY + 18}px`;
    };
    window.addEventListener("pointermove", follow);
    return () => window.removeEventListener("pointermove", follow);
  }, [playing]);

  const src = playing && mascotSrc(playing.name, MOODS[playing.name] ?? "cheer");
  return (
    <div className="eggs">
      {playing && (
        <div key={playing.id} className={`egg egg-${playing.name}`} aria-hidden="true">
          {playing.name === "bayad" ? (
            RAIN.map((style, i) => <img key={i} src={src} alt="" style={style} />)
          ) : (
            <div className="egg_actor" ref={playing.name === "sapi" ? ghost : undefined}>
              <span className="egg_line">{LINES[playing.name]}</span>
              <img src={src} alt="" />
            </div>
          )}
        </div>
      )}
      <p className={`egg_toast${playing ? " is-on" : ""}`} role="status">
        {playing && `${playing.isNew ? "Mascot found" : "Hello again"}: ${findProduct(playing.name).name} (${found} of ${total})`}
      </p>
    </div>
  );
}
