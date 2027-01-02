import { useState } from "react";
import { PiCarProfileFill } from "react-icons/pi";
import DemoShell, { Phone } from "../demo/DemoShell";
import "./slotwise.css";

// Same rules as Slotwise: the nearest open slot that fits, then the smallest,
// and a fee of ₱40 for the first 3 hours plus the car size's hourly rate.
const SIZES = ["S", "M", "L"];
const SIZE_NAMES = ["Small", "Medium", "Large"];
const GATES = ["A", "B", "C"];
const RATE = [20, 60, 100];
// number, size, distance from each gate, already taken
const SLOTS = [
  [1, 0, [12, 48, 90], true], [2, 0, [20, 40, 82], false], [3, 0, [28, 32, 74], false], [4, 0, [36, 24, 66], true],
  [5, 1, [24, 52, 70], false], [6, 1, [32, 44, 62], true], [7, 1, [40, 30, 54], false], [8, 1, [48, 28, 46], false],
  [9, 2, [44, 64, 40], false], [10, 2, [52, 56, 24], false],
].map(([id, size, far, taken]) => ({ id, size, far, taken }));

const nearest = (size, gate) => SLOTS
  .filter((slot) => !slot.taken && slot.size >= size)
  .sort((a, b) => a.far[gate] - b.far[gate] || a.size - b.size || a.id - b.id)[0];
const clock = (hour) => `${hour % 12 || 12}:00 ${hour < 12 ? "AM" : "PM"}`;

function Choice({ label, options, value, onChange, disabled }) {
  return (
    <div className="lot_choice" role="group" aria-label={label}>
      <span>{label}</span>
      <div>{options.map((option, at) => <button key={option} type="button" aria-pressed={at === value} disabled={disabled} onClick={() => onChange(at)}>{option}</button>)}</div>
    </div>
  );
}

export default function SlotwiseDemo({ onPlay }) {
  const [gate, setGate] = useState(0);
  const [size, setSize] = useState(1);
  const [stage, setStage] = useState("looking"); // looking, parked, paid
  const [hours, setHours] = useState(2);
  const slot = nearest(size, gate);
  const parked = stage !== "looking";
  const open = SLOTS.filter(({ taken }) => !taken).length - (parked ? 1 : 0);
  const extra = Math.max(0, hours - 3);
  const fee = 40 + extra * RATE[size];
  const leaveBy = clock(9 + Math.max(3, hours));

  return (
    <DemoShell slug="slotwise" name="Slotwise" mood={{ looking: "happy", parked: "thinking", paid: "cheer" }[stage]} onPlay={onPlay} title="Park a car," highlight="then pay on the phone" note="A pretend parking lot, and no money moves">
      <div className="lot_desk">
        <div className="lot">
          <p className="phone_label">Parking staff</p>
          <div className="lot_choices">
            <Choice label="Entrance" options={GATES} value={gate} onChange={setGate} disabled={parked} />
            <Choice label="Car size" options={SIZES} value={size} onChange={setSize} disabled={parked} />
          </div>
          <p className="lot_goes" aria-live="polite">
            {parked ? `Parked in slot ${slot.id}` : `Goes to slot ${slot.id}, distance ${slot.far[gate]}`}
          </p>
          {SIZES.map((_, row) => (
            <div key={row} className="lot_row">
              <p>{SIZE_NAMES[row]}</p>
              <ul>
                {SLOTS.filter((one) => one.size === row).map((one) => {
                  const mine = one.id === slot.id;
                  const look = one.taken ? "is-taken" : mine ? (parked ? "is-mine" : "is-nearest") : row < size ? "is-small" : "";
                  return (
                    <li key={one.id} className={look}>
                      <strong>{one.id}</strong>
                      {one.taken || (mine && parked) ? <PiCarProfileFill aria-label={one.taken ? "Taken" : "Your car"} /> : <small>{row < size ? "Too small" : one.far[gate]}</small>}
                      {mine && <em>{parked ? (stage === "paid" ? "Paid" : "You") : "Nearest"}</em>}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          {stage === "looking" && <button type="button" className="lot_btn" onClick={() => { setHours(2); setStage("parked"); }}>Park the car</button>}
          {stage === "parked" && <button type="button" className="lot_btn" disabled>Waiting for the driver to pay</button>}
          {stage === "paid" && <button type="button" className="lot_btn" onClick={() => setStage("looking")}>Release slot {slot.id}</button>}
        </div>

        <Phone label="Driver's phone">
          {stage === "looking" && (
            <>
              <h3>Find parking</h3>
              <div className="lot_card">
                <span>Sample Parking Lot</span>
                <strong>{open}</strong>
                <span>of {SLOTS.length} slots open</span>
              </div>
              <dl className="lot_fee">
                {SIZE_NAMES.map((name, at) => <div key={name}><dt>Fits a {name.toLowerCase()} car</dt><dd>{SLOTS.filter((one) => !one.taken && one.size >= at).length}</dd></div>)}
              </dl>
              <p>A slot isn&apos;t held for you until you arrive</p>
            </>
          )}
          {stage === "parked" && (
            <>
              <div className="lot_card">
                <span>Slot {slot.id}, since 9:00 AM</span>
                <span className="lot_gap">Fee so far</span>
                <strong aria-live="polite">₱{fee}.00</strong>
              </div>
              <dl className="lot_fee">
                <div><dt>First 3 hours</dt><dd>₱40</dd></div>
                {extra > 0 && <div><dt>{extra} more hour{extra > 1 ? "s" : ""} at ₱{RATE[size]}</dt><dd>₱{extra * RATE[size]}</dd></div>}
              </dl>
              <label className="lot_hours">
                <span>Time parked: <strong>{hours} hour{hours > 1 ? "s" : ""}</strong></span>
                <input type="range" min="1" max="10" value={hours} onChange={(event) => setHours(Number(event.target.value))} aria-valuetext={`${hours} hours`} />
              </label>
              <button type="button" className="lot_pay" onClick={() => setStage("paid")}>Pay ₱{fee}.00</button>
              <small>Demo payment, no money moves</small>
            </>
          )}
          {stage === "paid" && (
            <>
              <div className="lot_card is-pass">
                <span>₱{fee}.00 paid, exit pass</span>
                <span className="lot_gap">Leave by</span>
                <strong>{leaveBy}</strong>
              </div>
              <p>Show this at the exit<br />If you stay longer, you pay only the extra time</p>
            </>
          )}
        </Phone>
      </div>
    </DemoShell>
  );
}
