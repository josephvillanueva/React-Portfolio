import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.slug}`} className="card" style={{ "--accent": product.accent }}>
      <img src={product.slides[0].src} alt="" width="1600" height="1200" loading="lazy" />
      <span className="card_kind">{product.kind}{product.badge && <span className="badge">{product.badge}</span>}</span>
      <h3>{product.name}</h3>
      <p>{product.line}</p>
    </Link>
  );
}
