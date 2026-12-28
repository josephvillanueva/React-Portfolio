import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { findProduct } from "../../data/products";

// A soft light behind the page that follows the pointer, in the colour of the
// product being read. It moves one composited layer, so it stays cheap.
export default function Glow() {
  const light = useRef(null);
  const { pathname } = useLocation();
  const accent = findProduct(pathname.split("/products/")[1])?.accent;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return undefined;
    const follow = (event) => {
      if (light.current) light.current.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
    };
    window.addEventListener("pointermove", follow, { passive: true });
    return () => window.removeEventListener("pointermove", follow);
  }, []);

  return (
    <div className="glow" aria-hidden="true" style={accent && { "--accent": accent }}>
      <div ref={light} />
    </div>
  );
}
