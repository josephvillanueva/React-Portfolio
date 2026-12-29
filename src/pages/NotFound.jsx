import { Link } from "react-router-dom";
import { usePage } from "../components/site/usePage";
import Mascot from "../components/mascot/Mascot";

export default function NotFound() {
  usePage("Page not found");
  return (
    <div className="wrap page lost">
      <Mascot of="bantay" mood="oops" size="9rem" label />
      <h1>Bantay looked but there&apos;s nothing here</h1>
      <Link to="/products" className="btn btn-primary">See the products</Link>
    </div>
  );
}
