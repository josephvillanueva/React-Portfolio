import { useRef, useState } from "react";
import { PiPlayFill } from "react-icons/pi";
import "./film.css";

// Nothing but the cover loads until someone presses play.
export default function Film({ name, src, poster, title, about, note }) {
  const video = useRef(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    video.current.focus();
    // The player's own controls are on screen by then if the browser says no.
    video.current.play().catch(() => {});
  };

  return (
    <div className="film">
      <div className="film_text">
        <h3>{title}</h3>
        <p>{about}</p>
        <p className="film_note">{note}</p>
      </div>
      <div className="film_frame">
        {/* There is no talking, and the words are already in the picture. */}
        {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
        <video ref={video} src={src} poster={poster} width="864" height="1080" preload="none" playsInline controls={started} tabIndex={started ? 0 : -1} aria-label={`${name} video`} />
        {!started && (
          <button type="button" className="film_play" onClick={start} aria-label={`Play the ${name} video`}>
            <PiPlayFill aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
