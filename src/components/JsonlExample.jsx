import { useState } from "react";
import CodeBlock from "./CodeBlock.jsx";
import { THEME } from "../constants.js";

const MODES = [
  { key: "formatted", label: "Formatted JSON" },
  { key: "jsonl", label: "JSONL" },
];

function serialize(data, mode) {
  const entries = Array.isArray(data) ? data : [data];
  if (mode === "formatted") {
    return entries.map((e) => JSON.stringify(e, null, 2)).join("\n\n");
  }
  return entries.map((e) => JSON.stringify(e)).join("\n");
}

export default function JsonlExample({ data }) {
  const [mode, setMode] = useState("formatted");
  const code = serialize(data, mode);

  return (
    <div style={{ marginTop: 14 }}>
      <div
        style={{
          display: "inline-flex",
          background: THEME.panel,
          border: `1px solid ${THEME.borderStrong}`,
          borderRadius: 6,
          padding: 2,
          marginBottom: 10,
        }}
      >
        {MODES.map((m) => {
          const active = mode === m.key;
          return (
            <button
              key={m.key}
              onClick={() => setMode(m.key)}
              style={{
                background: active ? THEME.accent : "transparent",
                color: active ? "#FFFDF7" : THEME.inkMuted,
                border: "none",
                fontSize: 11,
                fontWeight: 600,
                padding: "5px 12px",
                borderRadius: 4,
                cursor: "pointer",
                fontFamily: '"Söhne", -apple-system, sans-serif',
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                transition: "all 0.15s",
              }}
            >
              {m.label}
            </button>
          );
        })}
      </div>
      <CodeBlock code={code} language="json" />
    </div>
  );
}
