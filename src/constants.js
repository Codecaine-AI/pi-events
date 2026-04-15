export const THEME = {
  bg: "#F5F1E9",
  panel: "#FAF7F0",
  panelAlt: "#FFFDF7",
  border: "#E8E2D2",
  borderStrong: "#D8D2C2",
  ink: "#1F1E1D",
  inkMuted: "#6B6965",
  inkSubtle: "#9A958B",
  accent: "#D97757",
  accentSoft: "#F2E2D6",
  codeBg: "#F4EFE2",
  codeBorder: "#DDD4BF",
  jsonlGreen: "#1D9E75",
  selectedBg: "#EFE6D0",
  hoverBg: "#F0EAD8",
  guide: "#D8D2C2",
};

export const POWER_CONFIG = {
  block: { label: "Can block", color: "#933030", bg: "#F5D4D4" },
  cancel: { label: "Can cancel", color: "#7A4509", bg: "#F0DCB5" },
  modify: { label: "Can modify", color: "#164F8B", bg: "#D4E5F5" },
  transform: { label: "Can transform", color: "#164F8B", bg: "#D4E5F5" },
  extend: { label: "Can extend", color: "#0A5A45", bg: "#C8E9DC" },
  intercept: { label: "Can intercept", color: "#164F8B", bg: "#D4E5F5" },
  observe: { label: "Observe only", color: "#555049", bg: "#E5E0CF" },
};

export const FIRE_ICONS = {
  "Once on boot, reload, or fork": "1×",
  "Once after session_start": "1×",
  "Each user input, before skill/template expansion": "∞",
  "Once per user prompt, before agent loop": "1/msg",
  "Once per user prompt": "1/msg",
  "Each turn (LLM call + tool execution cycle)": "∞/msg",
  "Before each LLM call (once per turn)": "∞/msg",
  "When any message begins (user/assistant/toolResult)": "∞",
  "During assistant streaming (token by token)": "∞∞",
  "When any message is fully received": "∞",
  "Before each tool executes": "∞",
  "When a tool begins executing": "∞",
  "During tool execution with partial results": "∞",
  "When tool finishes": "∞",
  "After tool execution, before result enters context": "∞",
  "When a turn completes": "∞/msg",
  "Once per user prompt, when agent loop finishes": "1/msg",
};

export const hasJsonl = (ev) =>
  ev.jsonl &&
  !ev.jsonl.startsWith("No ") &&
  !ev.jsonl.includes("Configuration only");
