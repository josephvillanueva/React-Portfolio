import { useId, useRef } from "react";
import "./tabs.css";

// One box, several views of it. `keep` leaves a view in the page while another
// one is open, so a half-finished demo is still there when you come back.
export default function Tabs({ label, tabs, open, onOpen }) {
  const id = useId();
  const row = useRef(null);
  const at = tabs.findIndex((tab) => tab.id === open);

  const onKeyDown = (event) => {
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    const next = (to + tabs.length) % tabs.length;
    onOpen(tabs[next].id);
    row.current.children[next].focus();
  };

  return (
    <>
      {tabs.length > 1 && (
        <div className={`tabs has-${tabs.length}`} role="tablist" aria-label={label} ref={row}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`${id}-${tab.id}`}
              aria-controls={`${id}-${tab.id}-view`}
              aria-selected={tab.id === open}
              tabIndex={tab.id === open ? 0 : -1}
              onClick={() => onOpen(tab.id)}
              onKeyDown={onKeyDown}
            >
              {tab.icon}{tab.name}
            </button>
          ))}
        </div>
      )}
      {tabs.map((tab) => (
        <div
          key={tab.id}
          className="tab_view"
          id={`${id}-${tab.id}-view`}
          role={tabs.length > 1 ? "tabpanel" : undefined}
          aria-labelledby={tabs.length > 1 ? `${id}-${tab.id}` : undefined}
          hidden={tab.id !== open}
        >
          {(tab.id === open || tab.keep) && tab.view}
        </div>
      ))}
    </>
  );
}
