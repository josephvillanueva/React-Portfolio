import { Link } from "react-router-dom";
import Mascot from "../mascot/Mascot";

export default function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.slug}`} className="card mascot_zone" style={{ "--accent": product.accent }}>
      <span className="card_pic">
        <img src={product.slides[0].src} alt="" width="1600" height="1200" loading="lazy" />
        <Mascot of={product.slug} hover="cheer" size="4rem" />
      </span>
      <span className="card_kind">{product.kind}{product.badge && <span className="badge">{product.badge}</span>}</span>
      <h3>{product.name}</h3>
      <p>{product.line}</p>
    </Link>
  );
}
