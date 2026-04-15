import { useState, useRef, useEffect } from "react";
import { EVENTS, ALL_EVENTS } from "./events/index.js";
import EventTree from "./components/EventTree.jsx";
import EventDetail from "./components/EventDetail.jsx";
import { THEME } from "./constants.js";

export default function App() {
  const [selected, setSelected] = useState(null);
  const [tab, setTab] = useState("overview");
  const detailRef = useRef(null);

  const selectedEvent = ALL_EVENTS.find((e) => e.name === selected);

  useEffect(() => {
    if (detailRef.current) {
      detailRef.current.scrollTo({ top: 0 });
    }
  }, [selected]);

  const handleSelect = (name) => {
    setSelected(name);
    setTab("overview");
  };

  return (
    <div
      style={{
        fontFamily: '"Söhne", -apple-system, BlinkMacSystemFont, sans-serif',
        display: "flex",
        height: "96vh",
        overflow: "hidden",
        background: THEME.bg,
        color: THEME.ink,
        borderRadius: 12,
        border: `1px solid ${THEME.borderStrong}`,
        boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
      }}
    >
      <EventTree phases={EVENTS} selected={selected} onSelect={handleSelect} />
      <EventDetail
        ref={detailRef}
        event={selectedEvent}
        tab={tab}
        onTabChange={setTab}
        onSelect={handleSelect}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
