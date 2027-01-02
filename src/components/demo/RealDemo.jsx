import { useEffect, useRef, useState } from "react";
import { PiArrowCounterClockwiseBold, PiArrowLeftBold, PiArrowRightBold, PiPauseFill, PiPlayFill } from "react-icons/pi";
import DemoShell from "./DemoShell";

const videos = import.meta.glob("../../assets/demos/*.mp4", { eager: true, query: "?url", import: "default" });
const percent = (share) => `${share * 100}%`;
// Long enough to read the words and find the glowing button.
const readingTime = (text) => 1500 + text.length * 45;
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Recordings of the real app, one video per device on a shared clock. Each step
// plays up to its `at`, then waits for a tap on the real button (`tap`) or, when
// nothing in the app is tapped, for a button next to it (`action`).
export default function RealDemo({ slug, name, demo, title, highlight, note, onPlay }) {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [missed, setMissed] = useState(0);
  const [auto, setAuto] = useState(false);
  const players = useRef({});
  const mainDevice = useRef(null);
  const tap = useRef(null);
  const root = useRef(null);
  const inView = useRef(false);
  const { devices, steps } = demo;
  const step = steps[at];
  const last = at === steps.length - 1;
  const all = () => Object.values(players.current).filter(Boolean);

  const jump = (next) => {
    all().forEach((video) => { video.pause(); video.currentTime = steps[next].at; });
    setPlaying(false);
    setAt(next);
  };
  const go = () => {
    if (playing || last) return;
    if (still()) { jump(at + 1); return; }
    setMissed(0);
    setAt(at + 1);
    setPlaying(true);
  };

  const toggleAuto = () => {
    if (!auto && last) jump(0);
    if (auto && playing) jump(at);
    setAuto(!auto);
  };

  // Show the first stop as soon as each video can be drawn.
  const ready = (event) => { if (event.target.currentTime === 0) event.target.currentTime = steps[at].at; };

  useEffect(() => {
    if (!playing) return undefined;
    const from = steps[at - 1].at;
    const until = steps[at].at;
    const list = all();
    const finish = () => {
      list.forEach((video) => { video.pause(); video.currentTime = until; });
      setPlaying(false);
    };
    list.forEach((video) => { video.currentTime = from; });
    Promise.all(list.map((video) => video.play())).catch(finish);
    const timer = setInterval(() => { if (list.every((video) => video.currentTime >= until - 0.03)) finish(); }, 40);
    // A stalled download must not leave the demo stuck.
    const limit = setTimeout(finish, (until - from) * 1000 + 6000);
    return () => { clearInterval(timer); clearTimeout(limit); };
  }, [playing, at, steps]);

  // Auto play presses the next button once there was time to read.
  useEffect(() => {
    if (!auto || playing) return undefined;
    const timer = setTimeout(last ? () => setAuto(false) : go, last ? 0 : readingTime(step.text));
    return () => clearTimeout(timer);
  });

  // Scrolling away stops it, so it never pulls the page back.
  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting;
      if (!entry.isIntersecting) setAuto(false);
    });
    watch.observe(root.current);
    return () => watch.disconnect();
  }, []);

  // Follow the story when it moves to the other device, or to a button that is off screen.
  useEffect(() => {
    if (at === 0 || !inView.current) return;
    const phone = window.matchMedia("(max-width: 600px)").matches;
    const moved = phone && playing && steps[at].on !== steps[at - 1].on;
    const target = playing ? moved && mainDevice.current : tap.current;
    if (!target) return;
    const { top, bottom } = target.getBoundingClientRect();
    if (!moved && top > (phone ? 250 : 90) && bottom < window.innerHeight - (phone ? 90 : 20)) return;
    target.scrollIntoView({ behavior: still() ? "auto" : "smooth", block: moved ? "start" : "center" });
  }, [at, playing, steps]);

  return (
    <DemoShell slug={slug} name={name} mood={step.mood} onPlay={onPlay} title={title} highlight={highlight} note={note}>
      <div className="real" ref={root}>
        <div className="real_text">
          <p className="real_count">{at + 1} of {steps.length}</p>
          <p className="real_say" aria-live="polite">{step.text}</p>
          <div className="real_buttons">
            {step.action && <button type="button" className="real_go" disabled={playing} onClick={go}>{step.action}<PiArrowRightBold aria-hidden="true" /></button>}
            {step.tap && <p className="real_hint"><i aria-hidden="true" />{auto ? "Playing by itself" : <>Tap what&apos;s glowing</>}</p>}
            {last && <button type="button" className="real_go" disabled={playing} onClick={() => jump(0)}><PiArrowCounterClockwiseBold aria-hidden="true" />Start over</button>}
            <div className="real_controls">
              <button type="button" className="real_back" onClick={toggleAuto}>{auto ? <PiPauseFill aria-hidden="true" /> : <PiPlayFill aria-hidden="true" />}<span>{auto ? "Pause" : "Auto play"}</span></button>
              {at > 0 && <button type="button" className="real_back" onClick={() => { setAuto(false); jump(at - 1); }}><PiArrowLeftBold aria-hidden="true" /><span>Back</span></button>}
            </div>
          </div>
          <div className="real_bar" aria-hidden="true"><i style={{ width: `${((at + 1) / steps.length) * 100}%` }} /></div>
        </div>
        <div className="real_devices">
          {Object.entries(devices).map(([id, { label, w, h, kind }]) => {
            const main = step.on === id;
            return (
              <div key={id} ref={main ? mainDevice : undefined} className={`real_device is-${kind}${main ? " is-main" : ""}`} hidden={!step.show.includes(id)}>
                <p>{label}</p>
                <div className="real_frame" style={{ "--ratio": w / h }}>
                  {/* On a phone a wide screen is zoomed in on the part that matters. */}
                  {/* The tap target is the real button below; a miss only points at it. */}
                  {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
                  <div className="real_screen" style={main ? { "--x": step.x, "--y": step.y } : undefined} onClick={() => setMissed(missed + 1)}>
                    <video
                      ref={(video) => { players.current[id] = video; }}
                      src={videos[`../../assets/demos/${slug}-${id}.mp4`]}
                      width={w}
                      height={h}
                      muted
                      playsInline
                      preload="auto"
                      onLoadedData={ready}
                      aria-label={`${label}, ${name} screen`}
                    />
                    {main && step.tap && !playing && (
                      <button
                        ref={tap}
                        key={missed}
                        type="button"
                        className={`real_tap${missed ? " is-missed" : ""}`}
                        style={{ left: percent(step.box[0]), top: percent(step.box[1]), width: percent(step.box[2]), height: percent(step.box[3]) }}
                        aria-label={step.tap}
                        onClick={(event) => { event.stopPropagation(); go(); }}
                      />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DemoShell>
  );
}
