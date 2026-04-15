export default {
  name: "turn_end",
  power: "observe",
  fires: "When a turn completes",
  summary: "Turn finished. Assistant response and all tool results available.",
  detail: "event.message is the assistant response. event.toolResults contains all tool results from this turn. If the LLM made no tool calls, the agent loop ends after this. Otherwise, the next turn begins.",
  jsonl: "No dedicated entry — the turn's messages were already written individually.",
  canReturn: "Nothing.",
  relatedEvents: ["turn_start", "agent_end"],
  useCases: ["Track turn completion", "Aggregate turn statistics"],
  codeExample: `pi.on("turn_end", async (event, ctx) => {\n  const tools = event.toolResults?.length || 0;\n  console.log(\`Turn \${event.turnIndex}: \${tools} tool calls\`);\n});`,
};
