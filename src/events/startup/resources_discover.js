export default {
  name: "resources_discover",
  power: "extend",
  fires: "Once after session_start",
  summary: "Contribute additional skill, prompt, and theme file paths.",
  detail: `Fires immediately after session_start. Extensions return additional file paths for skills, prompts, and themes that pi should load.\n\nThis is a configuration-only event — you cannot inject messages or context through it. Think of it as "here are some additional .md files to load."\n\nevent.cwd gives the working directory. event.reason is "startup" or "reload".`,
  jsonl: "No JSONL entry. Configuration only.",
  canReturn: "{ skills?: string[], prompts?: string[], themes?: string[] }",
  relatedEvents: ["session_start"],
  useCases: [
    "Dynamically register skills based on project type",
    "Load prompts from a custom directory",
    "Add themes from a shared package",
  ],
  codeExample: `pi.on("resources_discover", async (event, ctx) => {\n  return {\n    skills: [path.join(event.cwd, "custom-skills")],\n    prompts: [path.join(event.cwd, "prompts")],\n  };\n});`,
};
