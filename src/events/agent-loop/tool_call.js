export default {
  name: "tool_call",
  power: "block",
  fires: "Before each tool executes",
  summary: "The gatekeeper — inspect and optionally block tool execution.",
  detail: `Fires before a tool executes. This is the only event that can fully prevent an action.\n\nUse isToolCallEventType("bash", event) for typed access to event.input. Built-in tools include bash, read, write, edit, glob, grep, and more.\n\nevent.toolName, event.toolCallId, and event.input are available. Tool calls are embedded inside the AssistantMessage as ToolCall content blocks.`,
  jsonl: 'Tool calls are part of the AssistantMessage content array: {"type":"toolCall","id":"...","name":"...","arguments":{...}}.',
  jsonlExample: {
    type: "toolCall",
    id: "toolu_01HZ8CALLK4N9P5YBVCDQR8XT",
    name: "Read",
    arguments: {
      file_path: "/Users/me/projects/pi-events/src/events/user-input/input.js",
    },
  },
  canReturn: '{ block: true, reason: "..." } to prevent execution, or nothing to allow.',
  relatedEvents: ["tool_execution_start", "tool_result"],
  useCases: [
    "Block dangerous commands (rm -rf, sudo)",
    "Protect sensitive files (.env, secrets)",
    "Require confirmation for destructive operations",
    "Log all tool invocations",
  ],
  codeExample: `import { isToolCallEventType } from "@mariozechner/pi-coding-agent";\n\npi.on("tool_call", async (event, ctx) => {\n  if (isToolCallEventType("bash", event)) {\n    if (event.input.command.includes("rm -rf")) {\n      const ok = await ctx.ui.confirm("Danger", "Allow rm -rf?");\n      if (!ok) return { block: true, reason: "Blocked by user" };\n    }\n  }\n});`,
};
