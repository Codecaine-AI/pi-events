export default {
  name: "tool_execution_update",
  power: "observe",
  fires: "During tool execution with partial results",
  summary: "Tool streams intermediate output.",
  detail: "event.partialResult contains intermediate output. Not all tools emit updates — bash does (streaming stdout), but simple tools like read may not.",
  jsonl: "No JSONL entry for partial results.",
  canReturn: "Nothing.",
  relatedEvents: ["tool_execution_start", "tool_execution_end"],
  useCases: ["Stream tool output to a custom widget", "Monitor long-running commands"],
  codeExample: `pi.on("tool_execution_update", async (event, ctx) => {\n  if (event.toolName === "bash")\n    ctx.ui.setStatus("bash", event.partialResult?.slice(-50));\n});`,
};
