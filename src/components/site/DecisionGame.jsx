import { useState } from "react";
import { Link } from "react-router-dom";
import { decisions } from "../../data/decisions";
import { findProduct } from "../../data/products";
import Mascot from "../mascot/Mascot";

const verdict = (built, answer) => {
  if (built === answer) return built ? "I said yes too" : "I said no too";
  return built ? "I said yes" : "I said no";
};

// The visitor plays product owner on real decisions, then sees what I did.
export default function DecisionGame({ limit = decisions.length }) {
  const cards = decisions.slice(0, limit);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [agreed, setAgreed] = useState(0);
  const card = cards[index];

  if (!card) {
    return (
      <div className="game game_end" role="status">
        <div className="game_crowd">
          {[...new Set(cards.map((item) => item.product))].slice(0, 5).map((slug) => (
            <Mascot key={slug} of={slug} mood={agreed === cards.length ? "cheer" : "happy"} hover="surprised" size="4rem" />
          ))}
        </div>
        <p className="game_score">We agreed on {agreed} of {cards.length}</p>
        <p>{agreed === cards.length ? "All of them? We'd get along" : "We can talk about the rest"}</p>
        <div className="actions">
          <button type="button" className="btn" onClick={() => { setIndex(0); setAgreed(0); setAnswer(null); }}>Play again</button>
          {limit < decisions.length
            ? <Link to="/thinking" className="btn btn-primary">See all {decisions.length} decisions</Link>
            : <Link to="/contact" className="btn btn-primary">Tell me why I&apos;m wrong</Link>}
        </div>
      </div>
    );
  }

  const product = findProduct(card.product);
  const mood = answer === null ? "thinking" : answer === card.built ? "cheer" : "surprised";
  const choose = (built) => {
    setAnswer(built);
    if (built === card.built) setAgreed((count) => count + 1);
  };

  return (
    <div className="game" style={{ "--accent": product.accent }}>
      <p className="game_meta">
        <Mascot of={product.slug} mood={mood} />
        {product.name} · {index + 1} of {cards.length}
      </p>
      <p className="game_idea">{card.idea}</p>
      {answer === null ? (
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={() => choose(true)}>Yes</button>
          <button type="button" className="btn" onClick={() => choose(false)}>No</button>
        </div>
      ) : (
        <div className="game_answer" role="status">
          <p className="game_verdict">
            {verdict(card.built, answer)}
          </p>
          <p>{card.why}</p>
          <button type="button" className="btn btn-primary" onClick={() => { setIndex(index + 1); setAnswer(null); }}>
            {index + 1 < cards.length ? "Next" : "See how many we agreed on"}
          </button>
        </div>
      )}
    </div>
  );
}
