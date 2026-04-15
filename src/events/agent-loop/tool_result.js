export default {
  name: "tool_result",
  power: "modify",
  fires: "After tool execution, before result enters context",
  summary: "Modify tool output before the LLM sees it. Handlers chain like middleware.",
  detail: `Fires after tool execution. Can modify the result by returning { content, details, isError }. Omitted fields keep their current values.\n\nHandlers chain in extension load order — each sees the latest result after previous handler changes.\n\nUse isBashToolResult(event) for typed access to event.details.`,
  jsonl: 'Written as SessionMessageEntry with message.role: "toolResult". Contains toolCallId, toolName, content, details, and isError.',
  jsonlExample: {
    type: "message",
    id: "msg_01HZ8RESULTQ4K8R3T7Y2P5XBZ",
    timestamp: "2026-04-14T15:45:02.881Z",
    message: {
      role: "toolResult",
      toolCallId: "toolu_01HZ8CALLK4N9P5YBVCDQR8XT",
      toolName: "Read",
      content: [
        {
          type: "text",
          text: "1\texport default {\n2\t  name: \"input\",\n3\t  power: \"transform\",\n4\t  ...\n5\t};",
        },
      ],
      details: { path: "/Users/me/projects/pi-events/src/events/user-input/input.js", linesRead: 5 },
      isError: false,
    },
  },
  canReturn: "{ content?: ContentBlock[], details?: any, isError?: boolean }",
  relatedEvents: ["tool_call", "tool_execution_end"],
  useCases: [
    "Sanitize sensitive output before it reaches the LLM",
    "Truncate verbose tool output",
    "Enrich results with additional metadata",
    "Transform error messages",
  ],
  codeExample: `pi.on("tool_result", async (event, ctx) => {\n  if (event.toolName === "bash" && !event.isError) {\n    const text = event.content?.[0]?.text || "";\n    if (text.length > 5000) {\n      return {\n        content: [{ type: "text", text: text.slice(0, 5000) + "\\n[truncated]" }],\n      };\n    }\n  }\n});`,
};
