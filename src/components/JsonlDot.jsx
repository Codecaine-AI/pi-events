import { THEME } from "../constants.js";

export default function JsonlDot({ hasJsonl }) {
  if (!hasJsonl) {
    return (
      <span
        style={{
          display: "inline-block",
          width: 7,
          height: 7,
          borderRadius: "50%",
          background: "transparent",
          border: `1px solid ${THEME.borderStrong}`,
          flexShrink: 0,
        }}
      />
    );
  }
  return (
    <span
      title="Writes to JSONL"
      style={{
        display: "inline-block",
        width: 7,
        height: 7,
        borderRadius: "50%",
        background: THEME.jsonlGreen,
        flexShrink: 0,
      }}
    />
  );
}
