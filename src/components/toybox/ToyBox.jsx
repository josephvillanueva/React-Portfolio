import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { products } from "../../data/products";
import "./toybox.css";

const balls = products.filter((product) => product.ball);

// Decorative: every product is also a normal link further down the page.
export default function ToyBox() {
  const holder = useRef(null);
  const [label, setLabel] = useState(null);
  const [ready, setReady] = useState(false);
  const still = useReducedMotion();
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    let cleanup;
    // A fresh canvas each time, because a disposed WebGL canvas can't be reused.
    const canvas = document.createElement("canvas");
    holder.current.append(canvas);
    import("./scene")
      .then(({ createToyBox }) =>
        cancelled
          ? undefined
          : createToyBox({
              canvas,
              products: balls,
              still,
              onHover: setLabel,
              onOpen: (product) => navigate(`/products/${product.slug}`),
            }),
      )
      .then((dispose) => {
        if (cancelled) dispose?.();
        else {
          cleanup = dispose;
          setReady(true);
        }
      })
      .catch(() => {
        // No WebGL: the page works without the toy box.
      });
    return () => {
      cancelled = true;
      cleanup?.();
      canvas.remove();
    };
  }, [still, navigate]);

  return (
    <div className="toybox" aria-hidden="true">
      <div className="toybox_stage" ref={holder} />
      {label && (
        <span className="toybox_label" style={{ left: label.x, top: label.y }}>
          {label.name}
        </span>
      )}
      {ready && <p className="toybox_hint">{still ? "Click one to open it" : "You can push these around, or click one to open it"}</p>}
    </div>
  );
}
