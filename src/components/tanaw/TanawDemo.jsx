import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { PiCursorFill, PiPauseFill, PiPlayFill } from "react-icons/pi";
import Mascot from "../mascot/Mascot";
import "./tanaw.css";

// A pretend Tanaw on a made-up ferry page. Nothing here talks to an extension
// or to Claude, it only shows what each choice changes.
const TRIPS = [["6:30 AM", "Sample One", 3], ["9:00 AM", "Sample Two", 27], ["1:45 PM", "Sample Three", 12]];
const SWITCHES = [
  ["allowed", "Claude can read this site"],
  ["masked", "Hide emails, phone and card numbers"],
  ["tableHidden", "Hide the trips table"],
  ["mayAct", "Claude may ask to click and type"],
];
// What the pointer goes to on each step, and how long it stays there.
const STEPS = [
  ["trip", 1300, "Picking the 9:00 AM trip"],
  ["seats", 1300, "Typing 2 seats"],
  ["pay", 1500, "Stopping before paying"],
];

function output({ allowed, masked, tableHidden, paused }) {
  if (paused) return [["paused", ["Nothing, until you turn it back on"]]];
  if (!allowed) return [["not allowed", ["Nothing, you haven't allowed this site"]]];
  return [
    ["headings", ["Saturday trips"]],
    ["timers", ["Booking closes in 02:15:00"]],
    ["text", [`Questions? ${masked ? "[email hidden]" : "help@ferries.example"}`]],
    ["tables", tableHidden ? ["[hidden by you]"] : TRIPS.map(([time, boat, left]) => `${time.padEnd(9)}${boat.padEnd(14)}${left}`)],
  ];
}

export default function TanawDemo({ onPlay }) {
  const [choices, setChoices] = useState({ allowed: true, masked: true, tableHidden: false, mayAct: true });
  const [paused, setPaused] = useState(false);
  const [task, setTask] = useState("idle"); // idle, asking, running, done
  const [step, setStep] = useState(0);
  const [spot, setSpot] = useState(null);
  const page = useRef(null);

  const { allowed, masked, tableHidden, mayAct } = choices;
  const sees = allowed && !paused;
  const canAsk = sees && mayAct && !tableHidden;
  const running = task === "running";
  const done = task === "done";
  const reached = (at) => done || (running && step >= at);

  // On a phone the page is above the buttons, so bring it back into view.
  const approve = () => { setStep(0); setTask("running"); page.current.scrollIntoView({ block: "nearest" }); };
  const reset = () => { setTask("idle"); setStep(0); };
  const flip = (key) => { setChoices((now) => ({ ...now, [key]: !now[key] })); reset(); };

  useEffect(() => {
    if (!running) return undefined;
    const timer = setTimeout(() => (step < STEPS.length - 1 ? setStep(step + 1) : setTask("done")), STEPS[step][1]);
    return () => clearTimeout(timer);
  }, [running, step]);

  useLayoutEffect(() => {
    if (!running) return undefined;
    const aim = () => {
      const target = page.current.querySelector(`[data-spot="${STEPS[step][0]}"]`).getBoundingClientRect();
      const box = page.current.getBoundingClientRect();
      setSpot({ left: target.left - box.left + Math.min(target.width * 0.6, 120), top: target.top - box.top + target.height * 0.55 });
    };
    aim();
    window.addEventListener("resize", aim);
    return () => window.removeEventListener("resize", aim);
  }, [running, step]);

  const mood = !sees ? "sleepy" : done ? "cheer" : task === "idle" ? "happy" : "thinking";
  const status = running ? STEPS[step][2]
    : done ? "Done, and it left the paying to you"
      : paused ? "Paused, so there's nothing to ask"
        : !allowed ? "Allow the site first"
          : tableHidden ? "It can't see the trips, so it can't pick one"
            : !mayAct ? "It can only read right now"
              : "Want to see it do something?";

  return (
    <section className="tanaw" aria-label="Try Tanaw on a sample page">
      <button type="button" className="tanaw_cat" onClick={onPlay} aria-label="Play with Tanaw's mascot"><Mascot of="tanaw" mood={mood} /></button>
      <div className="tanaw_top">
        <h2>Flip a switch, <span>see what Claude gets</span></h2>
        <p>A pretend version with a made-up ferry page</p>
      </div>

      <div className="tanaw_desk">
        <div className={`tanaw_page${sees ? "" : " is-dark"}`} ref={page}>
          <div className="tanaw_bar"><i /><i /><i /><span>ferries.example</span></div>
          <div className="tanaw_body">
            <h3>Saturday trips</h3>
            <p className="tanaw_closes">Booking closes in <strong>02:15:00</strong></p>
            <div className={`tanaw_part${tableHidden ? " is-hidden" : ""}`}>
              <table>
                <thead><tr><th scope="col">Leaves</th><th scope="col">Boat</th><th scope="col">Seats left</th></tr></thead>
                <tbody>
                  {TRIPS.map(([time, boat, left], at) => (
                    <tr key={time} data-spot={at === 1 ? "trip" : undefined} className={at === 1 && reached(0) ? "is-picked" : ""}>
                      <td>{time}</td><td>{boat}</td><td>{left}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {tableHidden && <em>Hidden from Claude</em>}
            </div>
            <div className="tanaw_form">
              <span data-spot="seats"><small>Seats</small>{reached(1) ? "2" : "0"}</span>
              <span className="is-hidden"><small>Password, never read</small>••••••••</span>
              <b data-spot="pay" className={done ? "is-yours" : ""}>{done ? "You pay" : "Pay"}</b>
            </div>
            <p className="tanaw_help">Questions? <span className={masked ? "is-hidden" : ""}>help@ferries.example</span></p>
          </div>
          {!sees && <p className="tanaw_cover">Claude can&apos;t see this page</p>}
          {running && spot && <PiCursorFill className="tanaw_pointer" style={{ left: spot.left, top: spot.top }} aria-hidden="true" />}
        </div>

        <div className="tanaw_popup">
          <p className="tanaw_name"><strong>Tanaw</strong><span className={paused ? "is-off" : ""}>{paused ? "Paused" : "Connected"}</span></p>
          {SWITCHES.map(([key, label]) => (
            <button key={key} type="button" role="switch" aria-checked={choices[key]} className="tanaw_switch" onClick={() => flip(key)}>
              <span>{label}</span><i aria-hidden="true" />
            </button>
          ))}
          <button type="button" className="tanaw_btn" onClick={() => { setPaused(!paused); reset(); }}>
            {paused ? <PiPlayFill aria-hidden="true" /> : <PiPauseFill aria-hidden="true" />}{paused ? "Turn it back on" : "Pause everything"}
          </button>
          <div className={`tanaw_task${task === "asking" ? " is-asking" : ""}`}>
            {task === "asking" ? (
              <>
                <strong>Claude wants to do a task</strong>
                <p>Book two seats on the 9:00 AM trip, and stop before paying</p>
                <div>
                  <button type="button" className="tanaw_btn" onClick={reset}>Don&apos;t</button>
                  <button type="button" className="tanaw_btn is-yes" onClick={approve}>Approve</button>
                </div>
              </>
            ) : (
              <>
                <p aria-live="polite">{status}</p>
                {running
                  ? <button type="button" className="tanaw_btn" onClick={reset}>Stop</button>
                  : <button type="button" className="tanaw_btn is-yes" disabled={!canAsk} onClick={() => { setStep(0); setTask("asking"); }}>{done ? "Try it again" : "Give Claude a task"}</button>}
              </>
            )}
          </div>
        </div>
      </div>

      <div className="tanaw_gets" aria-live="polite">
        <h3>What Claude gets <small>Anything with stripes is left out</small></h3>
        <dl>
          {output({ ...choices, paused }).map(([name, lines]) => (
            <div key={name + lines.join()}><dt>{name}</dt>{lines.map((line) => <dd key={line}>{line}</dd>)}</div>
          ))}
        </dl>
      </div>
    </section>
  );
}
