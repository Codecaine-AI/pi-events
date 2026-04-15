import Badge from "./Badge.jsx";
import JsonlDot from "./JsonlDot.jsx";
import { THEME, hasJsonl } from "../constants.js";

const INDENT = 20;

function EventRow({ event, depth, selected, onSelect, accent }) {
  const isSelected = selected === event.name;
  return (
    <div
      onClick={() => onSelect(event.name)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "7px 12px 7px 10px",
        marginLeft: depth * INDENT,
        borderRadius: 6,
        cursor: "pointer",
        background: isSelected ? THEME.selectedBg : "transparent",
        borderLeft: isSelected ? `3px solid ${accent}` : "3px solid transparent",
        transition: "all 0.12s",
      }}
      onMouseEnter={(e) => {
        if (!isSelected) e.currentTarget.style.background = THEME.hoverBg;
      }}
      onMouseLeave={(e) => {
        if (!isSelected) e.currentTarget.style.background = "transparent";
      }}
    >
      <JsonlDot hasJsonl={hasJsonl(event)} />
      <span
        style={{
          fontSize: 13,
          fontWeight: isSelected ? 600 : 500,
          color: isSelected ? THEME.ink : THEME.ink,
          fontFamily: '"Source Code Pro", "JetBrains Mono", monospace',
          flex: 1,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {event.name}
      </span>
      <span
        style={{
          fontSize: 11,
          color: THEME.inkSubtle,
          fontStyle: "italic",
          fontFamily: '"Söhne", -apple-system, sans-serif',
          marginRight: 6,
          display: "none",
        }}
      >
        {event.summary}
      </span>
      <Badge power={event.power} />
    </div>
  );
}

function GroupBlock({ group, depth, selected, onSelect, accent }) {
  const tint = hexToRgba(accent, 0.04);
  return (
    <div
      style={{
        marginLeft: depth * INDENT,
        marginTop: 10,
        marginBottom: 10,
        padding: "10px 12px 12px",
        background: tint,
        border: `1px solid ${THEME.border}`,
        borderLeft: `2px solid ${accent}`,
        borderRadius: 6,
      }}
    >
      <div
        style={{
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: accent,
          marginBottom: 2,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span style={{ color: accent }}>↻</span>
        {group.label}
      </div>
      {group.hint && (
        <div
          style={{
            fontSize: 11,
            color: THEME.inkSubtle,
            fontStyle: "italic",
            marginBottom: 8,
            marginLeft: 18,
            fontFamily: '"Söhne", -apple-system, sans-serif',
          }}
        >
          {group.hint}
        </div>
      )}
      <div
        style={{
          marginTop: 6,
          paddingTop: 6,
          borderTop: `1px dashed ${THEME.border}`,
        }}
      >
        <Nodes
          items={group.items}
          depth={0}
          selected={selected}
          onSelect={onSelect}
          accent={accent}
        />
      </div>
    </div>
  );
}

function hexToRgba(hex, alpha) {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function Nodes({ items, depth, selected, onSelect, accent }) {
  return (
    <>
      {items.map((node, i) => {
        if (node.type === "event") {
          return (
            <EventRow
              key={node.event.name}
              event={node.event}
              depth={depth}
              selected={selected}
              onSelect={onSelect}
              accent={accent}
            />
          );
        }
        return (
          <GroupBlock
            key={`group-${i}`}
            group={node}
            depth={depth}
            selected={selected}
            onSelect={onSelect}
            accent={accent}
          />
        );
      })}
    </>
  );
}

function Phase({ phase, selected, onSelect }) {
  const eventCount = countEvents(phase.items);
  return (
    <section
      style={{
        margin: "14px 16px",
        padding: "14px 16px 12px",
        background: THEME.panelAlt,
        border: `1px solid ${THEME.border}`,
        borderLeft: `3px solid ${phase.phaseColor}`,
        borderRadius: 8,
        boxShadow: "0 1px 2px rgba(0,0,0,0.02)",
      }}
    >
      <header
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 4,
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 2,
            background: phase.phaseColor,
            display: "inline-block",
            flexShrink: 0,
          }}
        />
        <h2
          style={{
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: phase.phaseColor,
            margin: 0,
          }}
        >
          {phase.phase}
        </h2>
        <span
          style={{
            marginLeft: "auto",
            fontSize: 10,
            fontWeight: 600,
            color: THEME.inkSubtle,
            background: THEME.codeBg,
            border: `1px solid ${THEME.codeBorder}`,
            borderRadius: 10,
            padding: "1px 8px",
            fontFamily: '"Söhne", -apple-system, sans-serif',
          }}
        >
          {eventCount} {eventCount === 1 ? "event" : "events"}
        </span>
      </header>
      <p
        style={{
          fontSize: 12,
          color: THEME.inkSubtle,
          margin: "0 0 10px 20px",
          fontStyle: "italic",
          fontFamily: '"Söhne", -apple-system, sans-serif',
        }}
      >
        {phase.cadence}
      </p>
      <div
        style={{
          marginTop: 8,
          paddingTop: 8,
          borderTop: `1px dashed ${THEME.border}`,
        }}
      >
        <Nodes
          items={phase.items}
          depth={0}
          selected={selected}
          onSelect={onSelect}
          accent={phase.phaseColor}
        />
      </div>
    </section>
  );
}

function countEvents(items) {
  let n = 0;
  for (const node of items) {
    if (node.type === "event") n += 1;
    else if (node.type === "group") n += countEvents(node.items);
  }
  return n;
}

export default function EventTree({ phases, selected, onSelect }) {
  return (
    <div
      style={{
        flex: 5,
        minWidth: 0,
        overflowY: "auto",
        background: THEME.panel,
      }}
    >
      <div
        style={{
          padding: "20px 24px 10px",
          borderBottom: `1px solid ${THEME.border}`,
          position: "sticky",
          top: 0,
          background: THEME.panel,
          zIndex: 2,
        }}
      >
        <h1
          style={{
            fontSize: 16,
            fontWeight: 700,
            color: THEME.ink,
            margin: 0,
            letterSpacing: "-0.01em",
          }}
        >
          Pi Extension Events
        </h1>
        <p
          style={{
            fontSize: 12,
            color: THEME.inkMuted,
            margin: "4px 0 0",
            fontFamily: '"Söhne", -apple-system, sans-serif',
          }}
        >
          The agent lifecycle, top to bottom. Click any event to inspect it.
        </p>
      </div>
      {phases.map((phase) => (
        <Phase
          key={phase.phase}
          phase={phase}
          selected={selected}
          onSelect={onSelect}
        />
      ))}
      <div
        style={{
          padding: "14px 24px",
          fontSize: 11,
          color: THEME.inkSubtle,
          fontFamily: '"Söhne", -apple-system, sans-serif',
        }}
      >
        <span
          style={{
            display: "inline-block",
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: THEME.jsonlGreen,
            marginRight: 6,
            verticalAlign: "middle",
          }}
        />
        Green dot = event writes to the session JSONL
      </div>
    </div>
  );
}
