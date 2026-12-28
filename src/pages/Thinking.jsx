import { Link } from "react-router-dom";
import DecisionGame from "../components/site/DecisionGame";
import { usePage } from "../components/site/usePage";
import { principles } from "../data/decisions";
import { findProduct } from "../data/products";

export default function Thinking() {
  usePage("How I think", "How Joseph Villanueva decides what to build, what to skip, and why, with real examples.");
  return (
    <div className="wrap page">
      <h1>How I think</h1>
      <p className="page_lead">I don&apos;t really have a framework with a fancy name. These are just the things I keep going back to when I&apos;m making something.</p>
      <ol className="principles">
        {principles.map(({ title, detail, product: slug }) => {
          const product = findProduct(slug);
          return (
            <li key={title} style={{ "--accent": product.accent }}>
              <div>
                <h2>{title}</h2>
                <p>{detail}</p>
                <Link to={`/products/${slug}`}>See {product.name}</Link>
              </div>
              <img src={product.slides[product.slides.length > 2 ? 1 : 0].src} alt="" width="1600" height="1200" loading="lazy" />
            </li>
          );
        })}
      </ol>
      <section className="play" aria-labelledby="play-title">
        <div>
          <h2 id="play-title">What would you do?</h2>
          <p>These are eight real things I had to decide on. Pick one, then see if we agree.</p>
        </div>
        <DecisionGame />
      </section>
    </div>
  );
}
