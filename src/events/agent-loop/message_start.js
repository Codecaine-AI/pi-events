export default {
  name: "message_start",
  power: "observe",
  fires: "When any message begins (user/assistant/toolResult)",
  summary: "A message is starting to be processed or streamed.",
  detail: "Fires for user, assistant, and toolResult messages. event.message contains the message object. For assistant messages, this fires before streaming begins.",
  jsonl: "The message will become a SessionMessageEntry when complete.",
  jsonlExample: {
    type: "message",
    id: "msg_01HZ8ASSISTK4N9P5YBVCDQR8X",
    timestamp: "2026-04-14T15:49:30.014Z",
    message: {
      role: "assistant",
      content: [],
      provider: "anthropic",
      model: "claude-opus-4-6",
    },
  },
  canReturn: "Nothing.",
  relatedEvents: ["message_update", "message_end"],
  useCases: ["Start a loading indicator", "Log message types"],
  codeExample: `pi.on("message_start", async (event, ctx) => {\n  if (event.message.role === "assistant")\n    ctx.ui.setStatus("llm", "Streaming...");\n});`,
};
