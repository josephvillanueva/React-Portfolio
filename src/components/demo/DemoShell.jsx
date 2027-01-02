import Mascot from "../mascot/Mascot";
import "./demo.css";

// The frame every product demo shares: the mascot sits on the top edge and
// reacts through `mood`. Nothing in a demo calls a real app.
export default function DemoShell({ slug, name, mood, title, highlight, note, onPlay, children }) {
  return (
    <section className={`demo demo-${slug}`} aria-label={`See ${name} with made-up data`}>
      <button type="button" className="demo_mascot" onClick={onPlay} aria-label={`Play with ${name}'s mascot`}><Mascot of={slug} mood={mood} /></button>
      <div className="demo_top">
        <h2>{title} <span>{highlight}</span></h2>
        <p>{note}</p>
      </div>
      {children}
    </section>
  );
}
