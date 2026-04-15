export default {
  name: "turn_start",
  power: "observe",
  fires: "Each turn (LLM call + tool execution cycle)",
  summary: "A new LLM request/response cycle begins within the agent loop.",
  detail: "Fires at the start of each turn. A turn = one LLM call that may produce tool calls, which are then executed. event.turnIndex is 0-based. event.timestamp is the start time.",
  jsonl: "No JSONL entry.",
  canReturn: "Nothing.",
  relatedEvents: ["turn_end", "context"],
  useCases: ["Track turn count", "Log timing per turn"],
  codeExample: `pi.on("turn_start", async (event, ctx) => {\n  console.log(\`Turn \${event.turnIndex} starting\`);\n});`,
};
