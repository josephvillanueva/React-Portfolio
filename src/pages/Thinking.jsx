import { Link } from "react-router-dom";
import Mascot from "../components/mascot/Mascot";
import DecisionGame from "../components/site/DecisionGame";
import { usePage } from "../components/site/usePage";
import { principles } from "../data/decisions";
import { findProduct } from "../data/products";

export default function Thinking() {
  usePage("How I think", "How Joseph Villanueva decides what to build, what to skip, and why, with real examples.");
  return (
    <div className="wrap page">
      <h1>How I think</h1>
      <p className="page_lead">This is how I decide what to build, what can wait and what to say no to</p>
      <ol className="principles">
        {principles.map(({ title, detail, product: slug }, index) => {
          const product = findProduct(slug);
          return (
            <li key={title} className={index % 2 ? "mascot_zone" : "band mascot_zone"} style={{ "--accent": product.accent }}>
              <div>
                <h2>{title}</h2>
                <p>{detail}</p>
                <Link to={`/products/${slug}`} className="principles_link"><Mascot of={slug} mood="thinking" hover="cheer" size="3.25rem" />See {product.name}</Link>
              </div>
              <img src={product.slides[product.slides.length > 2 ? 1 : 0].src} alt="" width="1600" height="1200" loading="lazy" />
            </li>
          );
        })}
      </ol>
      <section className="play" aria-labelledby="play-title">
        <div>
          <h2 id="play-title">What would you do?</h2>
          <p>These are eight real things I had to decide on, see if we agree</p>
        </div>
        <DecisionGame />
      </section>
    </div>
  );
}
