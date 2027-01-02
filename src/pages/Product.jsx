import { PiArrowLeftBold, PiArrowRightBold, PiArrowSquareOutBold, PiCheckBold, PiCodeBold, PiDownloadSimpleBold, PiXBold } from "react-icons/pi";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Carousel from "../components/carousel/Carousel";
import Mascot from "../components/mascot/Mascot";
import { playEgg } from "../components/eggs/useEggs";
import Stage from "../components/demo/Stage";
import TechList from "../components/site/TechList";
import Exports from "../components/site/Exports";
import Tabs from "../components/tabs/Tabs";
import { usePage } from "../components/site/usePage";
import { demos, note } from "../data/demos";
import { filmOnly, films } from "../data/films";
import { findProduct, products } from "../data/products";
import NotFound from "./NotFound";

// What someone may want to look up after the story, one view at a time.
function Details({ product }) {
  const { limits, path, features, project } = product;
  const { architecture } = project;
  const tabs = [
    limits && {
      id: "limits",
      name: "What it can do",
      view: (
        <div className="limits">
          <div>
            <h3>What it can do</h3>
            <ul>{limits.can.map((item) => <li key={item}><PiCheckBold aria-hidden="true" />{item}</li>)}</ul>
          </div>
          <div className="is-off">
            <h3>What stays off</h3>
            <ul>{limits.off.map((item) => <li key={item}><PiXBold aria-hidden="true" />{item}</li>)}</ul>
          </div>
        </div>
      ),
    },
    path && {
      id: "use",
      name: "How you use it",
      view: <ol className="path">{path.map((stage) => <li key={stage}>{stage}</li>)}</ol>,
    },
    features && {
      id: "features",
      name: `Features (${features.length})`,
      view: (
        <ul className="features">
          {features.map((feature) => (
            <li key={feature.title}><strong>{feature.title}</strong> {feature.detail}</li>
          ))}
        </ul>
      ),
    },
    {
      id: "built",
      name: "How it's built",
      view: (
        <>
          {architecture && (
            /* Scrollable, so it must be reachable with the keyboard. */
            /* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */
            <div className="diagram" tabIndex={0} role="region" aria-label={`${product.name} architecture diagram`}>
              <img src={architecture.src} alt={architecture.alt} loading="lazy" />
            </div>
          )}
          <TechList items={project.tech} />
        </>
      ),
    },
  ].filter(Boolean);
  const [open, setOpen] = useState(tabs[0].id);

  return (
    <section className="details">
      <h2>{tabs.length > 1 ? "The details" : tabs[0].name}</h2>
      <Tabs label={`${product.name} details`} tabs={tabs} open={open} onOpen={setOpen} />
    </section>
  );
}

// Tanaw's pictures show the same screen as its demo.
const ONLY_DEMO = ["tanaw"];

function ProductPage({ product }) {
  const { problem, bet, decisions, next: toCheck, links, project, exports } = product;
  usePage(product.name, product.line);
  const at = products.indexOf(product);
  const next = products[(at + 1) % products.length];
  // The arrow stays on the same line as the last word of the name.
  const firstWords = next.name.split(" ");
  const lastWord = firstWords.pop();
  // The demo, the video and the pictures share one box.
  const stage = demos[product.slug] ?? (filmOnly[product.slug] && { ...filmOnly[product.slug], note });

  return (
    <article className="wrap page product" style={{ "--accent": product.accent }}>
      <Link to="/products" className="back"><PiArrowLeftBold aria-hidden="true" />All products</Link>
      <header className={`product_head${stage ? " has-demo" : ""}`}>
        <div>
          <h1>{product.name}</h1>
          {product.badge && <span className="badge">{product.badge}</span>}
          <p className="page_lead">{product.line}</p>
          <div className="actions">
            {project.demo && <a href={project.demo} className="btn btn-primary" target="_blank" rel="noreferrer">Open {product.name}<PiArrowSquareOutBold aria-hidden="true" /></a>}
            {project.download && <a href={project.download} className="btn btn-primary"><PiDownloadSimpleBold aria-hidden="true" />Download for Windows</a>}
            {project.github && <a href={project.github} className="btn" target="_blank" rel="noreferrer"><PiCodeBold aria-hidden="true" />View code</a>}
            {links?.map((link) => (
              <a key={link.url} href={link.url} className="btn" target="_blank" rel="noreferrer">{link.label}<PiArrowSquareOutBold aria-hidden="true" /></a>
            ))}
          </div>
        </div>
        {product.mascot && !stage && (
          <button type="button" className="product_mascot mascot_zone" onClick={() => playEgg(product.slug)} aria-label={`Play with ${product.name}'s mascot`}>
            <Mascot of={product.slug} hover="cheer" />
          </button>
        )}
      </header>

      {stage ? (
        <Stage
          slug={product.slug}
          name={product.name}
          {...stage}
          film={films[product.slug]}
          slides={ONLY_DEMO.includes(product.slug) ? null : product.slides}
          onPlay={() => playEgg(product.slug)}
        />
      ) : (
        <Carousel slides={product.slides} name={product.name} eager />
      )}

      {project.status && <p className="note">{project.status}</p>}

      {problem ? (
        <section className="story band">
          <div>
            <Mascot of={product.slug} mood="oops" />
            <h2>The problem</h2>
            <p>{problem}</p>
          </div>
          <div>
            <Mascot of={product.slug} mood="cheer" />
            <h2>What I went with</h2>
            <p>{bet}</p>
          </div>
        </section>
      ) : (
        project.description && <p className="product_about">{project.description}</p>
      )}

      {exports && <Exports {...exports} />}

      {decisions && (
        <section>
          <h2>What I decided, and why</h2>
          <div className="decisions">
            {decisions.map(([title, why]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{why}</p>
              </div>
            ))}
            {toCheck && (
              <div className="is-open">
                <h3>What I still need to check</h3>
                <p>{toCheck}</p>
              </div>
            )}
          </div>
        </section>
      )}

      <Details product={product} />

      <Link to={`/products/${next.slug}`} className="next" style={{ "--accent": next.accent }}>
        <span>Next: <strong>{firstWords.map((word) => `${word} `)}<span className="next_end">{lastWord}<PiArrowRightBold aria-hidden="true" /></span></strong><small>{next.line}</small></span>
        <img src={next.slides[0].src} alt="" width="1600" height="1200" loading="lazy" />
      </Link>
    </article>
  );
}

export default function Product() {
  const product = findProduct(useParams().slug);
  return product ? <ProductPage key={product.slug} product={product} /> : <NotFound />;
}
