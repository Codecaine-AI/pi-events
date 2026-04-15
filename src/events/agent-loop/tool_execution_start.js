export default {
  name: "tool_execution_start",
  power: "observe",
  fires: "When a tool begins executing",
  summary: "Tool execution has started.",
  detail: "Carries event.toolCallId, event.toolName, and event.args. Use for progress indicators or timing. Not all tools have meaningful start events.",
  jsonl: "No dedicated JSONL entry.",
  canReturn: "Nothing.",
  relatedEvents: ["tool_call", "tool_execution_update", "tool_execution_end"],
  useCases: ["Start a timer for the tool", "Show execution indicator"],
  codeExample: `pi.on("tool_execution_start", async (event, ctx) => {\n  ctx.ui.setStatus("tool", \`Running \${event.toolName}...\`);\n});`,
};
