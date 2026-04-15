export default {
  name: "session_start",
  power: "observe",
  fires: "Once on boot, reload, or fork",
  summary: "Session loaded, extensions initialized. Use to restore persisted state.",
  detail: `Fired when the session file is loaded and extensions are ready. This is your one-time setup hook.\n\nOn first boot, reason is "startup". After /reload, reason is "reload" and your old extension instance already received session_shutdown. After /fork, reason is "fork" and previousSessionFile points to the source.\n\nUse ctx.sessionManager.getEntries() to walk persisted CustomEntry objects and rebuild in-memory state. This avoids re-running expensive initialization on every /reload.`,
  jsonl: "No JSONL entry written. The session file already has a SessionHeader as its first line from when it was created.",
  canReturn: "Nothing — observation only.",
  relatedEvents: ["session_shutdown", "resources_discover"],
  useCases: [
    "Restore cached context from persisted entries",
    "Initialize UI widgets, status bars",
    "Set up external connections (file watchers, webhooks)",
  ],
  codeExample: `pi.on("session_start", async (event, ctx) => {\n  for (const entry of ctx.sessionManager.getEntries()) {\n    if (entry.type === "custom" && entry.customType === "my-cache") {\n      cachedContext = entry.data.context;\n      return;\n    }\n  }\n  // First boot — do expensive work\n  cachedContext = await gatherContext();\n  pi.appendEntry("my-cache", { context: cachedContext });\n});`,
};
