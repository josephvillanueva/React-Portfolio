import { useState } from "react";
import { PiCheckBold } from "react-icons/pi";
import DemoShell, { Phone } from "../demo/DemoShell";
import "./bayad.css";

// Same rules as Bayad: an item is shared equally by the people on it, and the
// service charge is shared equally by everyone who ordered. Amounts are centavos.
const PEOPLE = ["Alice", "Ben", "Dana"];
const ITEMS = [["Samgyup set", 150000, [true, true, true]], ["Beer", 45000, [true, true, false]], ["Cake", 15000, [false, true, true]]];

const pesos = (cents) => `₱${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
const spread = (amount, count) => Array.from({ length: count }, (_, at) => Math.floor(amount / count) + (at < amount % count ? 1 : 0));

function split(had, withService) {
  const parts = PEOPLE.map(() => 0);
  const lines = PEOPLE.map(() => []);
  const add = (title, amount, people) => {
    const pieces = spread(amount, people.length);
    people.forEach((person, at) => { parts[person] += pieces[at]; lines[person].push([title, pieces[at]]); });
  };
  const everyone = PEOPLE.map((_, person) => person);
  ITEMS.forEach(([title, price], item) => add(title, price, everyone.filter((person) => had[item][person])));
  if (withService) add("Service charge", ITEMS.reduce((sum, [, price]) => sum + price, 0) / 10, everyone.filter((person) => parts[person] > 0));
  return { parts, lines };
}

export default function BayadDemo({ onPlay }) {
  const [had, setHad] = useState(ITEMS.map(([, , people]) => people));
  const [withService, setWithService] = useState(true);
  const [stage, setStage] = useState("open"); // open, sent, rejected, paid
  const { parts, lines } = split(had, withService);
  const total = parts.reduce((sum, part) => sum + part, 0);
  const owed = parts[2];
  const locked = stage === "sent" || stage === "paid";

  // With nobody left on an item, everyone shares it, like in the app.
  const flip = (item, person) => setHad((now) => now.map((row, at) => {
    if (at !== item) return row;
    const next = row.map((on, who) => (who === person ? !on : on));
    return next.some(Boolean) ? next : row.map(() => true);
  }));
  const mood = { open: "happy", sent: "thinking", rejected: "oops", paid: "cheer" }[stage];

  return (
    <DemoShell slug="bayad" name="Bayad" mood={mood} onPlay={onPlay} title="Tap who had what," highlight="see who owes what" note="A pretend dinner with made-up people, and no money moves">
      <div className="bayad_desk">
        <div className="bayad_bill">
          <h3>Dinner, Alice paid</h3>
          {ITEMS.map(([title, price], item) => (
            <div key={title} className="bayad_item" role="group" aria-label={`Who had ${title}`}>
              <p><span>{title}</span><strong>{pesos(price)}</strong></p>
              <div>
                {PEOPLE.map((person, who) => (
                  <button key={person} type="button" aria-pressed={had[item][who]} disabled={locked} onClick={() => flip(item, who)}>
                    {had[item][who] && <PiCheckBold aria-hidden="true" />}{person}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <button type="button" role="switch" aria-checked={withService} disabled={locked} className="bayad_service" onClick={() => setWithService(!withService)}>
            <span>10% service charge</span><i aria-hidden="true" />
          </button>
          <ul className="bayad_shares" aria-label="What each person pays">
            {PEOPLE.map((person, who) => (
              <li key={person}><span>{person}</span><i style={{ "--part": parts[who] / total }} aria-hidden="true" /><strong>{pesos(parts[who])}</strong></li>
            ))}
          </ul>
          <p className="bayad_total"><span>Total {pesos(total)}</span><span><PiCheckBold aria-hidden="true" />Adds up</span></p>
        </div>

        <Phone label="Dana's phone">
          <div className="bayad_card">
            <small>{stage === "paid" ? "All settled with Alice" : "You owe Alice"}</small>
            <strong>{pesos(stage === "paid" ? 0 : owed)}</strong>
          </div>
          {stage !== "paid" && (
            <ul className="bayad_people" aria-label="What Dana's share is made of">
              {lines[2].map(([title, amount]) => <li key={title}><span>{title}</span><strong>{pesos(amount)}</strong></li>)}
            </ul>
          )}
          <div className="bayad_state" aria-live="polite">
            {stage === "open" && <p>Pay in GCash or your bank, then upload the screenshot</p>}
            {stage === "sent" && <p>Waiting for Alice to confirm<br />It still counts as unpaid until then</p>}
            {stage === "rejected" && <p className="is-bad"><strong>Alice rejected it</strong><br />Didn&apos;t arrive in my GCash</p>}
            {stage === "paid" && <p className="is-good"><strong>Alice confirmed it</strong><br />You&apos;re done here</p>}
          </div>
          {(stage === "open" || stage === "rejected") && <button type="button" className="bayad_btn" disabled={owed === 0} onClick={() => setStage("sent")}>{stage === "open" ? "Upload screenshot" : "Upload a new one"}</button>}
          {stage === "paid" && <button type="button" className="bayad_btn is-quiet" onClick={() => setStage("open")}>Start over</button>}
        </Phone>

        <Phone label="Alice's phone">
          <div className="bayad_card is-owed">
            <small>You are owed</small>
            <strong>{pesos(parts[1] + (stage === "paid" ? 0 : owed))}</strong>
          </div>
          <ul className="bayad_people">
            <li><span>Ben</span><strong>{pesos(parts[1])}</strong></li>
            <li><span>Dana</span><strong>{stage === "paid" ? "Settled" : pesos(owed)}</strong></li>
          </ul>
          {stage === "sent" ? (
            <div className="bayad_check">
              <div className="bayad_proof"><b>Sent!</b><strong>{pesos(owed)}</strong><small>From Dana</small></div>
              <p>Did it reach your account?</p>
              <div>
                <button type="button" className="bayad_btn is-quiet" onClick={() => setStage("rejected")}>Reject</button>
                <button type="button" className="bayad_btn" onClick={() => setStage("paid")}>Confirm</button>
              </div>
            </div>
          ) : <p className="bayad_empty">{stage === "paid" ? "You got Dana's payment" : "No payments to check yet"}</p>}
        </Phone>
      </div>
    </DemoShell>
  );
}
