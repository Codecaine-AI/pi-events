export default {
  name: "agent_end",
  power: "observe",
  fires: "Once per user prompt, when agent loop finishes",
  summary: "Agent loop complete. All messages from this run available.",
  detail: "event.messages contains all messages produced during this agent run (assistant responses, tool results, custom messages). The user can now type a new prompt.",
  jsonl: "No dedicated entry.",
  canReturn: "Nothing.",
  relatedEvents: ["agent_start", "before_agent_start"],
  useCases: ["Stop status indicators", "Log total run time", "Post-run analysis"],
  codeExample: `pi.on("agent_end", async (event, ctx) => {\n  ctx.ui.setStatus("agent", "");\n  const msgs = event.messages.length;\n  ctx.ui.notify(\`Done — \${msgs} messages\`, "info");\n});`,
};
