export default {
  name: "input",
  power: "transform",
  fires: "Each user input, before skill/template expansion",
  summary: "Intercept, rewrite, or fully handle user input before the agent sees it.",
  detail: `Fires after extension commands (/cmd) are checked but before skill and template expansion. The event sees raw input text.\n\nProcessing order:\n1. Extension commands checked first — if found, handler runs, input event skipped\n2. input event fires\n3. Skill commands (/skill:name) expanded\n4. Prompt templates expanded\n5. Agent processing begins\n\nevent.source tells you where it came from: "interactive" (typed), "rpc" (API), or "extension" (via sendUserMessage).`,
  jsonl: 'The user\'s message becomes a SessionMessageEntry with message.role: "user" — written after processing completes.',
  jsonlExample: {
    type: "message",
    id: "msg_01HZ8K3Q9V2RXG4P7T2N1ABCD",
    timestamp: "2026-04-14T15:32:11.421Z",
    message: {
      role: "user",
      content: [{ type: "text", text: "what's in this file?" }],
    },
  },
  canReturn: '{ action: "continue" } — pass through (default)\n{ action: "transform", text: "...", images?: [...] } — rewrite input\n{ action: "handled" } — skip agent entirely',
  relatedEvents: ["before_agent_start"],
  useCases: [
    "Rewrite shorthand (e.g., ?quick → concise prompt)",
    "Block certain inputs",
    "Handle commands without involving the LLM",
    "Route by source (skip processing for extension-injected messages)",
  ],
  codeExample: `pi.on("input", async (event, ctx) => {\n  if (event.text.startsWith("?quick "))\n    return { action: "transform", text: \`Respond briefly: \${event.text.slice(7)}\` };\n  if (event.text === "ping") {\n    ctx.ui.notify("pong", "info");\n    return { action: "handled" };\n  }\n  return { action: "continue" };\n});`,
};
