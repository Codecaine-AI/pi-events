export default {
  name: "message_update",
  power: "observe",
  fires: "During assistant streaming (token by token)",
  summary: "Streaming tokens from the LLM response.",
  detail: "Only fires for assistant messages during streaming. event.assistantMessageEvent carries the token-by-token stream data. event.message has the accumulated content so far.",
  jsonl: "No per-token JSONL entry. The final message is written at message_end.",
  canReturn: "Nothing.",
  relatedEvents: ["message_start", "message_end"],
  useCases: ["Live progress indicators", "Real-time streaming analysis", "Token counting"],
  codeExample: `pi.on("message_update", async (event, ctx) => {\n  const tokens = event.message.content\n    ?.filter(c => c.type === "text")\n    .map(c => c.text).join("").length;\n  ctx.ui.setStatus("tokens", \`\${tokens} chars\`);\n});`,
};
