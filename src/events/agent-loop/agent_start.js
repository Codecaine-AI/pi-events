export default {
  name: "agent_start",
  power: "observe",
  fires: "Once per user prompt",
  summary: "Agent loop begins. Use for logging or timers.",
  detail: "Purely observational. Fires right after before_agent_start, when the agent loop is about to start processing. No event data beyond the type.",
  jsonl: "No JSONL entry.",
  canReturn: "Nothing.",
  relatedEvents: ["agent_end", "before_agent_start"],
  useCases: ["Start a timer", "Log agent activation", "Set a status indicator"],
  codeExample: `pi.on("agent_start", async (_event, ctx) => {\n  ctx.ui.setStatus("agent", "Working...");\n});`,
};
