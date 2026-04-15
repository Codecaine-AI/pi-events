export default {
  name: "session_before_tree",
  power: "cancel",
  fires: "On /tree navigation",
  summary: "About to navigate the session tree. Cancel or provide custom branch summary.",
  detail: `Fires on /tree navigation. event.preparation has targetId, oldLeafId, commonAncestorId, entriesToSummarize, and whether the user wants a summary.\n\nTree navigation moves the leaf pointer within the same JSONL file (unlike fork which creates a new file). The abandoned branch can optionally be summarized.`,
  jsonl: 'If summarizing, writes a BranchSummaryEntry: {"type":"branch_summary","fromId":"...","summary":"..."}.',
  jsonlExample: {
    type: "branch_summary",
    fromId: "msg_01HZ7AUTH4FLOW8X3K2Q5VWXY",
    summary: "User asked about authentication flow; agent explained JWT validation and refresh token rotation, then refactored auth middleware in src/auth.ts.",
    details: { custom: false },
  },
  canReturn: "{ cancel: true } or { summary: { summary, details } }",
  relatedEvents: ["session_tree"],
  useCases: ["Custom branch summarization", "Block navigation during streaming", "Auto-label branches"],
  codeExample: `pi.on("session_before_tree", async (event, ctx) => {\n  if (!event.preparation.userWantsSummary) return;\n  const summary = await summarize(event.preparation.entriesToSummarize);\n  return { summary: { summary, details: { custom: true } } };\n});`,
};
