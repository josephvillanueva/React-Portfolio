import { useEffect, useRef } from "react";
import { PiArrowRightBold, PiCaretLeftBold, PiCaretRightBold } from "react-icons/pi";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ToyBox from "../components/toybox/ToyBox";
import Carousel from "../components/carousel/Carousel";
import Mascot from "../components/mascot/Mascot";
import DecisionGame from "../components/site/DecisionGame";
import { usePage } from "../components/site/usePage";
import { featured, products } from "../data/products";

// Links to sections of the old one-page site still land somewhere useful.
const OLD_LINKS = {
  "#about": "/about", "#experience": "/about", "#skills": "/about", "#services": "/about",
  "#testimonials": "/about", "#process": "/thinking", "#case-studies": "/products",
  "#portfolio": "/products", "#contact": "/contact", "#engineering-case-study": "/products/slotwise",
};

// Sapi follows Bantay and both are green, so its section uses its purple.
const TINTS = { sapi: "#8f7cf0" };

const rest = products.filter((product) => !featured.includes(product));

export default function Home() {
  usePage("", "Products by Joseph Villanueva, Systems Analyst and UI/UX Lead, and why he made each one.");
  const { hash } = useLocation();
  const navigate = useNavigate();
  const row = useRef(null);
  const slide = (way) => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.current.scrollBy({ left: way * row.current.clientWidth * 0.7, behavior: calm ? "auto" : "smooth" });
  };

  useEffect(() => {
    const slug = hash.match(/^#(.+)-case-study$/)?.[1];
    const target = OLD_LINKS[hash] ?? (products.some((product) => product.slug === slug) ? `/products/${slug}` : null);
    if (target) navigate(target, { replace: true });
  }, [hash, navigate]);

  return (
    <>
      <section className="hero">
        <ToyBox />
        <div className="wrap hero_text">
          <h1>I figure out what&apos;s worth building</h1>
          <p>{"Hi, I'm Joseph, Systems Analyst and UI/UX Lead at SMITS\nI look for the real problem, decide what goes in first and what can wait, then work with the team to get it out"}</p>
          <div className="actions">
            <Link to="/products" className="btn btn-primary">See the products</Link>
            <Link to="/thinking" className="btn">How I think</Link>
          </div>
        </div>
      </section>

      <section className="wrap showcase" aria-labelledby="showcase-title">
        <header className="showcase_head band" style={{ "--accent": featured[0].accent }}><h2 id="showcase-title">Start with these five</h2></header>
        {featured.map((product, index) => (
          <article className="show band mascot_zone" key={product.slug} style={{ "--accent": product.accent, "--tint": TINTS[product.slug] }}>
            <Carousel slides={product.slides} name={product.name} eager={index === 0} />
            <div className="show_text">
              <Mascot of={product.slug} hover="cheer" size="5.5rem" label className="show_mascot" />
              <h3><Link to={`/products/${product.slug}`}>{product.name}</Link></h3>
              <p className="show_line">{product.line}</p>
              <p className="show_problem">{product.problem}</p>
              <p className="show_no"><strong>What I said no to</strong> {product.saidNo}</p>
              <Link to={`/products/${product.slug}`} className="btn" >More about {product.name}</Link>
            </div>
          </article>
        ))}
      </section>

      <section className="rest" aria-labelledby="rest-title">
        <div className="wrap rest_head">
          <h2 id="rest-title">There are {rest.length} more</h2>
          <div className="rest_tools">
            <button type="button" className="rest_arrow" onClick={() => slide(-1)} aria-label="Slide back"><PiCaretLeftBold aria-hidden="true" /></button>
            <button type="button" className="rest_arrow" onClick={() => slide(1)} aria-label="Slide to more products"><PiCaretRightBold aria-hidden="true" /></button>
            <Link to="/products" className="btn">See all {products.length}<PiArrowRightBold aria-hidden="true" /></Link>
          </div>
        </div>
        <ul className="rest_row" ref={row}>
          {rest.map((product) => (
            <li key={product.slug}>
              <Link to={`/products/${product.slug}`}>
                <img src={product.slides[0].src} alt="" width="1600" height="1200" loading="lazy" draggable="false" />
                <strong>{product.name}</strong>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap play" aria-labelledby="play-title">
        <div>
          <h2 id="play-title">What would you do?</h2>
          <p>These are real things I had to decide on, see if we agree</p>
        </div>
        <DecisionGame limit={3} />
      </section>
    </>
  );
}
