export default {
  name: "context",
  power: "modify",
  fires: "Before each LLM call (once per turn)",
  summary: "Modify the message array the LLM sees, without affecting the session file.",
  detail: `Fires before each individual LLM call within the agent loop. You receive a deep copy of event.messages — safe to mutate.\n\nUnlike before_agent_start (once per prompt), context fires on every turn. So across 5 turns, you get 5 chances to reshape the array. Each time, the array has grown with latest tool results.\n\nModifications are ephemeral — the real session data is unchanged. Next turn, you get the full unfiltered array again.\n\nThis is the escape hatch for the accumulation problem — you can strip duplicate CustomMessageEntry objects, prune old tool output, or inject synthetic messages that never hit the JSONL.`,
  jsonl: "No JSONL entry. All modifications are ephemeral — they only affect the current LLM call.",
  canReturn: "{ messages: AgentMessage[] }",
  relatedEvents: ["before_agent_start", "turn_start"],
  useCases: [
    "Inject synthetic context messages without persisting",
    "Strip noisy tool output from earlier turns",
    "Prune old messages to manage context window",
    "Filter out stale CustomMessageEntry objects",
  ],
  codeExample: `pi.on("context", async (event, ctx) => {\n  // Inject ephemeral context at the top\n  const contextMsg = {\n    role: "user",\n    content: [{ type: "text", text: "Project context: ..." }],\n    timestamp: Date.now(),\n  };\n  // Filter out old noise\n  const cleaned = event.messages.filter(m => !isStale(m));\n  return { messages: [contextMsg, ...cleaned] };\n});`,
};
