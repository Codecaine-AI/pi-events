export default {
  name: "session_shutdown",
  power: "observe",
  fires: "On exit (Ctrl+C, Ctrl+D, SIGTERM) or before /reload",
  summary: "Cleanup time. Save state, close connections.",
  detail: "Fires on exit or before /reload tears down the current extension runtime. After /reload, session_start fires for the new runtime.\n\nUse this for cleanup — save in-memory state, close file handles, stop watchers, disconnect from external services.",
  jsonl: "No JSONL entry. The session file is already up to date.",
  canReturn: "Nothing.",
  relatedEvents: ["session_start"],
  useCases: ["Persist in-memory state", "Close connections", "Stop file watchers", "Flush logs"],
  codeExample: `pi.on("session_shutdown", async (_event, ctx) => {\n  await saveState();\n  watcher?.close();\n});`,
};
