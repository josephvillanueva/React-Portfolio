import { Link, NavLink } from "react-router-dom";
import ThemeToggle from "../theme/ThemeToggle";
import "./site.css";

const LINKS = [
  ["/products", "Products"],
  ["/thinking", "How I think"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export default function SiteHeader() {
  return (
    <header className="site_header">
      <div className="site_header-bar">
        <Link to="/" className="site_name">Joseph Villanueva</Link>
        <nav aria-label="Main" className="site_nav">
          {LINKS.map(([to, label]) => (
            <NavLink key={to} to={to}>{label}</NavLink>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
