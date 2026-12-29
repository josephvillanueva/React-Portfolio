import { hasMascot, mascotAlt, mascotSrc } from "../../data/mascots";
import "./mascot.css";

// Any mascot in any mood, anywhere: <Mascot of="bantay" mood="oops" size="6rem" />
// `hover` is the mood it changes to when you point at it, or at the closest
// element with the class "mascot_zone". `line` puts words in a speech bubble.
// Without `label` it is decoration and screen readers skip it.
export default function Mascot({ of, mood = "happy", hover, size, line, label = false, className = "" }) {
  if (!hasMascot(of)) return null;
  const face = (which, extra) => (
    <img key={which} className={extra} src={mascotSrc(of, which)} alt={label && !extra.includes("is-hover") ? mascotAlt(of, which) : ""} loading="lazy" draggable="false" />
  );
  return (
    <span className={`mascot mascot-${mood} ${className}`} style={size ? { "--mascot": size } : undefined}>
      {line && <span className="mascot_line">{line}</span>}
      <span className="mascot_face" key={mood}>
        {face(mood, "mascot_img")}
        {hover && hover !== mood && face(hover, "mascot_img is-hover")}
      </span>
    </span>
  );
}
