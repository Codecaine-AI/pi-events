export default {
  name: "tool_execution_end",
  power: "observe",
  fires: "When tool finishes",
  summary: "Tool completed. Full result available but not yet modifiable — use tool_result for that.",
  detail: "event.result has the full output, event.isError indicates failure. This is observational — to modify results, use tool_result instead.",
  jsonl: "No dedicated entry. Result is captured in the subsequent tool_result event.",
  canReturn: "Nothing.",
  relatedEvents: ["tool_execution_start", "tool_result"],
  useCases: ["Stop the tool timer", "Log tool results"],
  codeExample: `pi.on("tool_execution_end", async (event, ctx) => {\n  if (event.isError)\n    ctx.ui.notify(\`\${event.toolName} failed\`, "error");\n});`,
};
