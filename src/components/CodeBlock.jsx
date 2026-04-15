import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import { THEME } from "../constants.js";

export default function CodeBlock({ code, language = "typescript" }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // no-op
    }
  };

  return (
    <div
      style={{
        position: "relative",
        background: "#FFFDF7",
        border: `1px solid ${THEME.codeBorder}`,
        borderRadius: 6,
        overflow: "hidden",
      }}
    >
      <button
        onClick={handleCopy}
        aria-label={copied ? "Copied" : "Copy to clipboard"}
        style={{
          position: "absolute",
          top: 8,
          right: 8,
          zIndex: 2,
          background: copied ? THEME.accent : THEME.panel,
          border: `1px solid ${copied ? THEME.accent : THEME.borderStrong}`,
          color: copied ? "#FFFDF7" : THEME.inkMuted,
          width: 28,
          height: 28,
          padding: 0,
          borderRadius: 4,
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.15s",
        }}
        title={copied ? "Copied" : "Copy to clipboard"}
      >
        {copied ? (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
        )}
      </button>
      <Highlight theme={themes.github} code={code.trimEnd()} language={language}>
        {({ style, tokens, getLineProps, getTokenProps }) => (
          <pre
            style={{
              ...style,
              background: "#FFFDF7",
              backgroundColor: "#FFFDF7",
              fontSize: 12,
              lineHeight: 1.7,
              padding: "14px 0",
              margin: 0,
              overflowX: "auto",
              fontFamily: '"Source Code Pro", monospace',
            }}
          >
            {tokens.map((line, i) => {
              const lineProps = getLineProps({ line });
              return (
                <div
                  key={i}
                  {...lineProps}
                  style={{
                    ...lineProps.style,
                    display: "flex",
                    paddingRight: 14,
                  }}
                >
                  <span
                    style={{
                      width: 40,
                      flexShrink: 0,
                      textAlign: "right",
                      paddingRight: 14,
                      color: THEME.inkSubtle,
                      userSelect: "none",
                      opacity: 0.7,
                    }}
                  >
                    {i + 1}
                  </span>
                  <span style={{ flex: 1, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
                    {line.map((token, key) => (
                      <span key={key} {...getTokenProps({ token })} />
                    ))}
                  </span>
                </div>
              );
            })}
          </pre>
        )}
      </Highlight>
    </div>
  );
}
