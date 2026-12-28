import { Link } from "react-router-dom";
import { usePage } from "../components/site/usePage";
import { findProduct } from "../data/products";

export default function NotFound() {
  usePage("Page not found");
  const { mascot } = findProduct("bantay");
  return (
    <div className="wrap page lost">
      <img src={mascot.src} alt={mascot.alt} />
      <h1>Bantay looked but there&apos;s nothing here</h1>
      <Link to="/products" className="btn btn-primary">See the products</Link>
    </div>
  );
}
