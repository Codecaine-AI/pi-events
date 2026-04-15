import { POWER_CONFIG } from "../constants.js";

export default function Badge({ power }) {
  const cfg = POWER_CONFIG[power];
  return (
    <span
      style={{
        fontSize: 10,
        fontWeight: 700,
        padding: "3px 8px",
        borderRadius: 4,
        color: cfg.color,
        background: cfg.bg,
        whiteSpace: "nowrap",
        letterSpacing: "0.04em",
        textTransform: "none",
        fontFamily: '"Söhne", -apple-system, sans-serif',
      }}
    >
      {cfg.label}
    </span>
  );
}
