import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ToyBox from "../components/toybox/ToyBox";
import Carousel from "../components/carousel/Carousel";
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

export default function Home() {
  usePage("", "Products by Joseph Villanueva, Systems Analyst and UI/UX Lead, and why he made each one.");
  const { hash } = useLocation();
  const navigate = useNavigate();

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
        <header className="showcase_strip band"><h2 id="showcase-title">Start with these five</h2></header>
        {featured.map((product, index) => (
          <article className="show band" key={product.slug} style={{ "--accent": product.accent, "--tint": TINTS[product.slug] }}>
            <Carousel slides={product.slides} name={product.name} eager={index === 0} />
            <div className="show_text">
              {product.mascot && <img className="show_mascot" src={product.mascot.src} alt={product.mascot.alt} loading="lazy" />}
              <h3><Link to={`/products/${product.slug}`}>{product.name}</Link></h3>
              <p className="show_line">{product.line}</p>
              <p className="show_problem">{product.problem}</p>
              <p className="show_no"><strong>What I said no to</strong> {product.saidNo}</p>
              <Link to={`/products/${product.slug}`} className="btn" >More about {product.name}</Link>
            </div>
          </article>
        ))}
        <div className="showcase_strip band"><Link to="/products" className="btn btn-primary">See all {products.length}</Link></div>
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
