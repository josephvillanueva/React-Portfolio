import { Link, useParams } from "react-router-dom";
import Carousel from "../components/carousel/Carousel";
import { playEgg } from "../components/eggs/useEggs";
import { usePage } from "../components/site/usePage";
import { findProduct, products } from "../data/products";
import NotFound from "./NotFound";

function ProductPage({ product }) {
  const { problem, bet, decisions, path, next: toCheck, features, links, project } = product;
  usePage(product.name, product.line);
  const at = products.indexOf(product);
  const next = products[(at + 1) % products.length];
  const { architecture } = project;

  return (
    <article className="wrap page product" style={{ "--accent": product.accent }}>
      <Link to="/products" className="back">All products</Link>
      <header className="product_head">
        <div>
          <h1>{product.name}</h1>
          {product.badge && <span className="badge">{product.badge}</span>}
          <p className="page_lead">{product.line}</p>
          <div className="actions">
            {project.demo && <a href={project.demo} className="btn btn-primary" target="_blank" rel="noreferrer">Open {product.name}</a>}
            {project.download && <a href={project.download} className="btn btn-primary">Download for Windows</a>}
            {project.github && <a href={project.github} className="btn" target="_blank" rel="noreferrer">View code</a>}
            {links?.map((link) => (
              <a key={link.url} href={link.url} className="btn" target="_blank" rel="noreferrer">{link.label}</a>
            ))}
          </div>
        </div>
        {product.mascot && (
          <button type="button" className="product_mascot" onClick={() => playEgg(product.slug)} aria-label={`Play with ${product.mascot.alt}`}>
            <img src={product.mascot.src} alt="" />
          </button>
        )}
      </header>

      <Carousel slides={product.slides} name={product.name} eager />

      {project.status && <p className="note">{project.status}</p>}

      {problem ? (
        <section className="story">
          <div>
            <h2>Why I made it</h2>
            <p>{problem}</p>
          </div>
          <div>
            <h2>What I did about it</h2>
            <p>{bet}</p>
          </div>
        </section>
      ) : (
        project.description && <p className="product_about">{project.description}</p>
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
        <section>
          <h2>How you use it</h2>
          <ol className="path">
            {path.map((stage) => <li key={stage}>{stage}</li>)}
          </ol>
        </section>
      )}

      {features && (
        <details className="more">
          <summary>All the features ({features.length})</summary>
          <ul className="features">
            {features.map((feature) => (
              <li key={feature.title}><strong>{feature.title}</strong> {feature.detail}</li>
            ))}
          </ul>
        </details>
      )}

      {architecture && (
        <details className="more">
          <summary>How it&apos;s built</summary>
          {/* Scrollable, so it must be reachable with the keyboard. */}
          {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
          <div className="diagram" tabIndex={0} role="region" aria-label={`${product.name} architecture diagram`}>
            <img src={architecture.src} alt={architecture.alt} loading="lazy" />
          </div>
        </details>
      )}
      <ul className="tags" aria-label="Built with">
        {project.tech.map((item) => <li key={item}>{item}</li>)}
      </ul>

      {toCheck && (
        <section className="next_test">
          <h2>What I still need to check</h2>
          <p>{toCheck}</p>
        </section>
      )}

      <Link to={`/products/${next.slug}`} className="next" style={{ "--accent": next.accent }}>
        <span>Next: <strong>{next.name}</strong><small>{next.line}</small></span>
        <img src={next.slides[0].src} alt="" width="1600" height="1200" loading="lazy" />
      </Link>
    </article>
  );
}

export default function Product() {
  const product = findProduct(useParams().slug);
  return product ? <ProductPage key={product.slug} product={product} /> : <NotFound />;
}
