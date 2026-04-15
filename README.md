# Pi Extension Events

Interactive reference for the pi agent extension event lifecycle. Browse each event, see when it fires, what it can return, whether it writes to the session JSONL, and example handler code.

## Quick start

```bash
make install
make dev
```

The frontend runs on port **5173** — open `http://localhost:5173` in your browser.

### Make targets

- `make install` — install dependencies (`npm install`)
- `make dev` — start the Vite dev server
- `make build` — produce a production build in `dist/`
- `make preview` — serve the production build locally
- `make clean` — remove `node_modules` and `dist`

## Project layout

```
pi-events/
├── index.html
├── vite.config.js
├── package.json
├── README.md
└── src/
    ├── main.jsx              # React root
    ├── App.jsx               # top-level layout
    ├── constants.js          # POWER_CONFIG, FIRE_ICONS, hasJsonl
    ├── components/
    │   ├── Badge.jsx
    │   ├── JsonlDot.jsx
    │   ├── Section.jsx
    │   ├── EventTree.jsx     # primary hierarchical flow view
    │   └── EventDetail.jsx   # right-side inspector, shown on click
    └── events/
        ├── index.js          # aggregates all events + phase metadata
        ├── startup/
        │   ├── session_start.js
        │   └── resources_discover.js
        ├── user-input/
        │   └── input.js
        ├── agent-loop/
        │   ├── before_agent_start.js
        │   ├── agent_start.js
        │   ├── turn_start.js
        │   ├── context.js
        │   ├── message_start.js
        │   ├── message_update.js
        │   ├── message_end.js
        │   ├── tool_call.js
        │   ├── tool_execution_start.js
        │   ├── tool_execution_update.js
        │   ├── tool_execution_end.js
        │   ├── tool_result.js
        │   ├── turn_end.js
        │   └── agent_end.js
        ├── session-operations/
        │   ├── session_before_switch.js
        │   ├── session_before_fork.js
        │   ├── session_before_compact.js
        │   ├── session_before_tree.js
        │   ├── model_select.js
        │   └── user_bash.js
        └── shutdown/
            └── session_shutdown.js
```

## Adding or editing an event

1. Create a file in the appropriate phase folder under `src/events/<phase>/`.
2. Default-export an object with the shape used by existing events:
   ```js
   export default {
     name: "my_event",
     power: "observe", // block | cancel | modify | transform | extend | intercept | observe
     fires: "...",
     summary: "...",
     detail: "...",
     jsonl: "...",
     canReturn: "...",
     relatedEvents: [],
     useCases: [],
     codeExample: `...`,
   };
   ```
3. Import it in `src/events/index.js` and add it to the matching phase's `events` array.

New phases: add a new object to the `EVENTS` array in `src/events/index.js` with `phase`, `phaseColor`, `phaseBg`, and `events`.

## Phases

- **Startup** — session boot, reload, fork
- **User input** — the text the user just typed
- **Agent loop** — every turn and tool call inside a run
- **Session operations** — `/new`, `/resume`, `/fork`, `/compact`, `/tree`, `/model`, `!` shell
- **Shutdown** — exit or pre-`/reload` cleanup
