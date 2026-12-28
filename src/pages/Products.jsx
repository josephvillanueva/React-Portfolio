import ProductCard from "../components/site/ProductCard";
import { usePage } from "../components/site/usePage";
import { products } from "../data/products";

export default function Products() {
  usePage("Products", "Apps, tools and prototypes by Joseph Villanueva, each with its story, decisions and architecture.");
  return (
    <div className="wrap page">
      <h1>Things I made</h1>
      <p className="page_lead">Open any of them to see why I made it, what I decided on, and how it&apos;s built.</p>
      <div className="cards">
        {products.filter((product) => product.tier < 3).map((product) => <ProductCard key={product.slug} product={product} />)}
      </div>
      <h2 className="page_sub">Practice projects and client work</h2>
      <div className="cards is-small">
        {products.filter((product) => product.tier === 3).map((product) => <ProductCard key={product.slug} product={product} />)}
      </div>
    </div>
  );
}
