import { PiArrowLeftBold, PiArrowRightBold, PiArrowSquareOutBold, PiCaretDownBold, PiCheckBold, PiCodeBold, PiDownloadSimpleBold, PiXBold } from "react-icons/pi";
import { Link, useParams } from "react-router-dom";
import Carousel from "../components/carousel/Carousel";
import Mascot from "../components/mascot/Mascot";
import { playEgg } from "../components/eggs/useEggs";
import RealDemo from "../components/demo/RealDemo";
import TanawDemo from "../components/tanaw/TanawDemo";
import TechList from "../components/site/TechList";
import { usePage } from "../components/site/usePage";
import { demos } from "../data/demos";
import { findProduct, products } from "../data/products";
import NotFound from "./NotFound";

function Dropdown({ title, children }) {
  return (
    <details className="more">
      <summary>
        <span>{title}</span>
        <span className="more_hint" aria-hidden="true">
          <span className="more_show">Show</span>
          <span className="more_hide">Hide</span>
          <PiCaretDownBold />
        </span>
      </summary>
      {children}
    </details>
  );
}

const DEMOS = { tanaw: TanawDemo };
// Tanaw's pictures show the same screen as its demo.
const ONLY_DEMO = ["tanaw"];

function ProductPage({ product }) {
  const { problem, bet, decisions, limits, path, next: toCheck, features, links, project } = product;
  usePage(product.name, product.line);
  const at = products.indexOf(product);
  const next = products[(at + 1) % products.length];
  // The arrow stays on the same line as the last word of the name.
  const firstWords = next.name.split(" ");
  const lastWord = firstWords.pop();
  const { architecture } = project;
  // A product with its own demo opens with it, and the pictures come after.
  const Demo = DEMOS[product.slug] ?? (demos[product.slug] && RealDemo);

  return (
    <article className="wrap page product" style={{ "--accent": product.accent }}>
      <Link to="/products" className="back"><PiArrowLeftBold aria-hidden="true" />All products</Link>
      <header className={`product_head${Demo ? " has-demo" : ""}`}>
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
        {product.mascot && !Demo && (
          <button type="button" className="product_mascot mascot_zone" onClick={() => playEgg(product.slug)} aria-label={`Play with ${product.name}'s mascot`}>
            <Mascot of={product.slug} hover="cheer" />
          </button>
        )}
      </header>

      {Demo && <Demo slug={product.slug} name={product.name} {...demos[product.slug]} onPlay={() => playEgg(product.slug)} />}
      {!ONLY_DEMO.includes(product.slug) && <Carousel slides={product.slides} name={product.name} eager={!Demo} />}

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

      {limits && (
        <section className="limits">
          <div>
            <h2>What it can do</h2>
            <ul>{limits.can.map((item) => <li key={item}><PiCheckBold aria-hidden="true" />{item}</li>)}</ul>
          </div>
          <div className="is-off">
            <h2>What stays off</h2>
            <ul>{limits.off.map((item) => <li key={item}><PiXBold aria-hidden="true" />{item}</li>)}</ul>
          </div>
        </section>
      )}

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
          </div>
        </section>
      )}

      {path && (
        <section className="band">
          <h2>How you use it</h2>
          <ol className="path">
            {path.map((stage) => <li key={stage}>{stage}</li>)}
          </ol>
        </section>
      )}

      {features && (
        <Dropdown title={`All the features (${features.length})`}>
          <ul className="features">
            {features.map((feature) => (
              <li key={feature.title}><strong>{feature.title}</strong> {feature.detail}</li>
            ))}
          </ul>
        </Dropdown>
      )}

      {architecture && (
        <Dropdown title="How it's built">
          {/* Scrollable, so it must be reachable with the keyboard. */}
          {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
          <div className="diagram" tabIndex={0} role="region" aria-label={`${product.name} architecture diagram`}>
            <img src={architecture.src} alt={architecture.alt} loading="lazy" />
          </div>
        </Dropdown>
      )}
      <TechList items={project.tech} />

      {toCheck && (
        <section className="next_test band">
          <Mascot of={product.slug} mood="thinking" size="6rem" />
          <div>
            <h2>What I still need to check</h2>
            <p>{toCheck}</p>
          </div>
        </section>
      )}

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
