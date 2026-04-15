import { forwardRef } from "react";
import Badge from "./Badge.jsx";
import Section from "./Section.jsx";
import CodeBlock from "./CodeBlock.jsx";
import JsonlExample from "./JsonlExample.jsx";
import { THEME, hasJsonl } from "../constants.js";

const EventDetail = forwardRef(function EventDetail(
  { event, tab, onTabChange, onSelect, onClose },
  ref
) {
  return (
    <div
      ref={ref}
      style={{
        flex: 3,
        minWidth: 0,
        borderLeft: `1px solid ${THEME.border}`,
        overflowY: "auto",
        background: THEME.panelAlt,
      }}
    >
      {!event ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            color: THEME.inkSubtle,
            fontSize: 13,
            flexDirection: "column",
            gap: 8,
            padding: 32,
            textAlign: "center",
            fontFamily: '"Söhne", -apple-system, sans-serif',
          }}
        >
          <span style={{ fontSize: 28, opacity: 0.4 }}>←</span>
          <span>Select an event to inspect its details, code, and JSONL effect.</span>
        </div>
      ) : (
        <div style={{ padding: "24px 28px" }}>
          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 12,
              marginBottom: 6,
              flexWrap: "wrap",
            }}
          >
            <h2
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: THEME.ink,
                margin: 0,
                fontFamily: '"Source Code Pro", monospace',
                letterSpacing: "-0.01em",
              }}
            >
              {event.name}
            </h2>
            <Badge power={event.power} />
            {onClose && (
              <button
                onClick={onClose}
                style={{
                  marginLeft: "auto",
                  background: "transparent",
                  border: "none",
                  color: THEME.inkSubtle,
                  fontSize: 18,
                  cursor: "pointer",
                  padding: 4,
                  lineHeight: 1,
                }}
                title="Close details"
              >
                ×
              </button>
            )}
          </div>
          <p
            style={{
              fontSize: 13,
              color: THEME.inkMuted,
              margin: "0 0 20px",
              fontStyle: "italic",
              fontFamily: '"Söhne", -apple-system, sans-serif',
            }}
          >
            {event.fires}
          </p>

          {/* Tabs */}
          <div
            style={{
              display: "flex",
              gap: 0,
              borderBottom: `1px solid ${THEME.border}`,
              marginBottom: 20,
            }}
          >
            {["overview", "code", ...(hasJsonl(event) ? ["jsonl"] : [])].map((t) => (
              <button
                key={t}
                onClick={() => onTabChange(t)}
                style={{
                  background: "none",
                  border: "none",
                  borderBottom:
                    tab === t
                      ? `2px solid ${THEME.accent}`
                      : "2px solid transparent",
                  color: tab === t ? THEME.ink : THEME.inkSubtle,
                  fontSize: 11,
                  fontWeight: 700,
                  padding: "8px 14px",
                  cursor: "pointer",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  fontFamily: '"Söhne", -apple-system, sans-serif',
                  transition: "all 0.15s",
                }}
              >
                {t === "jsonl" ? "JSONL effect" : t}
              </button>
            ))}
          </div>

          {/* Tab content */}
          {tab === "overview" && (
            <div>
              <p
                style={{
                  fontSize: 14,
                  lineHeight: 1.7,
                  color: THEME.ink,
                  margin: "0 0 20px",
                  whiteSpace: "pre-line",
                  fontFamily: '"Söhne", -apple-system, sans-serif',
                }}
              >
                {event.detail}
              </p>

              <Section title="Return value">
                <pre
                  style={{
                    fontSize: 12,
                    color: THEME.ink,
                    background: THEME.codeBg,
                    padding: "12px 14px",
                    borderRadius: 6,
                    border: `1px solid ${THEME.codeBorder}`,
                    whiteSpace: "pre-wrap",
                    margin: 0,
                    lineHeight: 1.6,
                    fontFamily: '"Source Code Pro", monospace',
                  }}
                >
                  {event.canReturn}
                </pre>
              </Section>

              <Section title="Use cases">
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {event.useCases.map((uc, i) => (
                    <div
                      key={i}
                      style={{
                        fontSize: 13,
                        color: THEME.ink,
                        display: "flex",
                        gap: 8,
                        fontFamily: '"Söhne", -apple-system, sans-serif',
                      }}
                    >
                      <span style={{ color: THEME.accent, flexShrink: 0 }}>→</span>
                      {uc}
                    </div>
                  ))}
                </div>
              </Section>

              {event.relatedEvents.length > 0 && (
                <Section title="Related events">
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {event.relatedEvents.map((re) => (
                      <button
                        key={re}
                        onClick={() => onSelect(re)}
                        style={{
                          background: THEME.panel,
                          border: `1px solid ${THEME.borderStrong}`,
                          color: THEME.ink,
                          fontSize: 12,
                          padding: "4px 10px",
                          borderRadius: 6,
                          cursor: "pointer",
                          fontFamily: '"Source Code Pro", monospace',
                          transition: "all 0.12s",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = THEME.accent;
                          e.currentTarget.style.color = THEME.accent;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = THEME.borderStrong;
                          e.currentTarget.style.color = THEME.ink;
                        }}
                      >
                        {re}
                      </button>
                    ))}
                  </div>
                </Section>
              )}
            </div>
          )}

          {tab === "code" && (
            <CodeBlock code={event.codeExample} language="typescript" />
          )}

          {tab === "jsonl" && (
            <div>
              <p
                style={{
                  fontSize: 14,
                  lineHeight: 1.7,
                  color: THEME.ink,
                  margin: 0,
                  fontFamily: '"Söhne", -apple-system, sans-serif',
                }}
              >
                {event.jsonl}
              </p>
              {hasJsonl(event) ? (
                <div
                  style={{
                    marginTop: 16,
                    padding: "12px 14px",
                    background: "#E3F2EA",
                    border: "1px solid #BADBC6",
                    borderRadius: 6,
                    fontSize: 12,
                    color: "#1D5E40",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontFamily: '"Söhne", -apple-system, sans-serif',
                  }}
                >
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      background: THEME.jsonlGreen,
                      flexShrink: 0,
                    }}
                  />
                  This event writes to the session JSONL file.
                </div>
              ) : null}
              {hasJsonl(event) && event.jsonlExample && (
                <JsonlExample data={event.jsonlExample} />
              )}
              {!hasJsonl(event) && (
                <div
                  style={{
                    marginTop: 16,
                    padding: "12px 14px",
                    background: THEME.codeBg,
                    border: `1px solid ${THEME.codeBorder}`,
                    borderRadius: 6,
                    fontSize: 12,
                    color: THEME.inkMuted,
                    fontFamily: '"Söhne", -apple-system, sans-serif',
                  }}
                >
                  Ephemeral — no data persisted to the session file.
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
});

export default EventDetail;
