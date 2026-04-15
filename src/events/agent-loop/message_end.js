export default {
  name: "message_end",
  power: "observe",
  fires: "When any message is fully received",
  summary: "Message complete. For assistant messages, the full response including tool calls is available.",
  detail: "Fires when a message is complete. For assistant messages, this includes usage data (token counts, costs), stopReason, provider, and model fields. The complete content array has text, thinking, and toolCall blocks.",
  jsonl: "The complete message is persisted as a SessionMessageEntry with all metadata (usage, stopReason, provider, model).",
  jsonlExample: {
    type: "message",
    id: "msg_01HZ8ASSISTK4N9P5YBVCDQR8X",
    timestamp: "2026-04-14T15:49:33.502Z",
    message: {
      role: "assistant",
      content: [
        { type: "text", text: "I'll read the file and summarize it for you." },
        {
          type: "toolCall",
          id: "toolu_01HZ8CALLK4N9P5YBVCDQR8XT",
          name: "Read",
          arguments: { file_path: "/Users/me/projects/pi-events/src/events/user-input/input.js" },
        },
      ],
      stopReason: "tool_use",
      usage: {
        inputTokens: 1240,
        outputTokens: 87,
        cacheReadTokens: 8420,
        cacheCreationTokens: 0,
        cost: { input: 0.00372, output: 0.00131, cacheRead: 0.00253, total: 0.00756 },
      },
      provider: "anthropic",
      model: "claude-opus-4-6",
    },
  },
  canReturn: "Nothing.",
  relatedEvents: ["message_start", "tool_call"],
  useCases: ["Log costs", "Track token usage", "Trigger post-response actions"],
  codeExample: `pi.on("message_end", async (event, ctx) => {\n  if (event.message.role === "assistant") {\n    const cost = event.message.usage?.cost?.total;\n    if (cost) ctx.ui.setStatus("cost", \`$\${cost.toFixed(4)}\`);\n  }\n});`,
};
