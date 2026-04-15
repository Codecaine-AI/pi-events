import { THEME } from "../constants.js";

export default function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <h3
        style={{
          fontSize: 10,
          fontWeight: 800,
          color: THEME.inkMuted,
          textTransform: "uppercase",
          letterSpacing: "0.12em",
          margin: "0 0 8px",
        }}
      >
        {title}
      </h3>
      {children}
    </div>
  );
}
