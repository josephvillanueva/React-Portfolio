import { useRef, useState } from "react";
import { PiCaretLeftBold, PiCaretRightBold } from "react-icons/pi";
import "./carousel.css";

// Native scroll snapping does the swiping, so it works with touch, trackpads
// and the keyboard. The arrows and dots only scroll the same strip.
export default function Carousel({ slides, name, eager = false }) {
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const many = slides.length > 1;

  const go = (next) => {
    const strip = track.current;
    strip.scrollTo({ left: ((next + slides.length) % slides.length) * strip.clientWidth });
  };
  const onScroll = () => {
    const strip = track.current;
    setIndex(Math.min(slides.length - 1, Math.round(strip.scrollLeft / strip.clientWidth)));
  };

  return (
    <div className="carousel" role="group" aria-roledescription="carousel" aria-label={`${name} pictures`}>
      <div className="carousel_frame">
        <div className="carousel_track" ref={track} onScroll={onScroll}>
          {slides.map((slide, position) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              width="1600"
              height="1200"
              loading={eager && position === 0 ? "eager" : "lazy"}
              aria-hidden={position !== index}
            />
          ))}
        </div>
        {many && (
          <>
            <button type="button" className="carousel_arrow is-back" onClick={() => go(index - 1)} aria-label={`Previous ${name} picture`}>
              <PiCaretLeftBold aria-hidden="true" />
            </button>
            <button type="button" className="carousel_arrow is-next" onClick={() => go(index + 1)} aria-label={`Next ${name} picture`}>
              <PiCaretRightBold aria-hidden="true" />
            </button>
          </>
        )}
      </div>
      <div className="carousel_foot">
        <p aria-live="polite">{slides[index].caption}</p>
        {many && (
          <div className="carousel_dots">
            {slides.map((slide, position) => (
              <button
                key={slide.src}
                type="button"
                className={position === index ? "is-on" : ""}
                aria-label={`Picture ${position + 1} of ${slides.length}`}
                aria-current={position === index ? "true" : undefined}
                onClick={() => go(position)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
