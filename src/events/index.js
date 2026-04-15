import session_start from "./startup/session_start.js";
import resources_discover from "./startup/resources_discover.js";

import input from "./user-input/input.js";

import before_agent_start from "./agent-loop/before_agent_start.js";
import agent_start from "./agent-loop/agent_start.js";
import turn_start from "./agent-loop/turn_start.js";
import context from "./agent-loop/context.js";
import message_start from "./agent-loop/message_start.js";
import message_update from "./agent-loop/message_update.js";
import message_end from "./agent-loop/message_end.js";
import tool_call from "./agent-loop/tool_call.js";
import tool_execution_start from "./agent-loop/tool_execution_start.js";
import tool_execution_update from "./agent-loop/tool_execution_update.js";
import tool_execution_end from "./agent-loop/tool_execution_end.js";
import tool_result from "./agent-loop/tool_result.js";
import turn_end from "./agent-loop/turn_end.js";
import agent_end from "./agent-loop/agent_end.js";

import session_before_switch from "./session-operations/session_before_switch.js";
import session_before_fork from "./session-operations/session_before_fork.js";
import session_before_compact from "./session-operations/session_before_compact.js";
import session_before_tree from "./session-operations/session_before_tree.js";
import model_select from "./session-operations/model_select.js";
import user_bash from "./session-operations/user_bash.js";

import session_shutdown from "./shutdown/session_shutdown.js";

const ev = (event) => ({ type: "event", event });
const group = (label, items, hint) => ({ type: "group", label, items, hint });

export const EVENTS = [
  {
    phase: "Startup",
    phaseColor: "#1D9E75",
    cadence: "Fires once on boot, reload, or fork",
    items: [ev(session_start), ev(resources_discover)],
  },
  {
    phase: "User input",
    phaseColor: "#185FA5",
    cadence: "Fires each time the user submits input",
    items: [ev(input)],
  },
  {
    phase: "Agent turn",
    phaseColor: "#534AB7",
    cadence: "Runs once per user prompt",
    items: [
      ev(before_agent_start),
      ev(agent_start),
      group(
        "Agent loop",
        [
          ev(turn_start),
          ev(context),
          ev(message_start),
          ev(message_update),
          ev(message_end),
          group(
            "Tool call cycle",
            [
              ev(tool_call),
              ev(tool_execution_start),
              ev(tool_execution_update),
              ev(tool_execution_end),
              ev(tool_result),
            ],
            "Only when the LLM requested tools"
          ),
          ev(turn_end),
        ],
        "Repeats per turn — one LLM call + any tool calls it made"
      ),
      ev(agent_end),
    ],
  },
  {
    phase: "Session operations",
    phaseColor: "#993C1D",
    cadence: "Ad-hoc — /new, /resume, /fork, /compact, /tree, /model, or shell",
    items: [
      ev(session_before_switch),
      ev(session_before_fork),
      ev(session_before_compact),
      ev(session_before_tree),
      ev(model_select),
      ev(user_bash),
    ],
  },
  {
    phase: "Shutdown",
    phaseColor: "#5F5E5A",
    cadence: "Fires on exit or before /reload",
    items: [ev(session_shutdown)],
  },
];

export function flattenEvents(items) {
  const out = [];
  const walk = (nodes) => {
    for (const node of nodes) {
      if (node.type === "event") out.push(node.event);
      else if (node.type === "group") walk(node.items);
    }
  };
  walk(items);
  return out;
}

export const ALL_EVENTS = EVENTS.flatMap((p) => flattenEvents(p.items));
