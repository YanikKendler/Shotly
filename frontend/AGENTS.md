<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Code guidelines

*AI notice*

Whenever you write new code or modify existing code to a degree where it is no longer recognizable as the original and that spans more than one line/instruction (in case of formatting) - add a comment like `//AI generated` in front of the code block or if it is a new file, at the top of the file. 

For example: modifying a call with a `?? []` to catch null or undefined values, or changing a `for` loop to a `forEach` loop do not require an AI notice. But a change that adds a new function, class, or significant logic should include the AI notice.

In most cases a comment like `//AI generated` is sufficient, a bigger function or longer codeblock may require a more detailed comment explaining what was generated and why. But for one or two lines, the function calls themselves should be sufficient, only add further comments if the logic is complex or non-obvious.

This is to ensure that future developers can distinguish between human-written and AI-generated code.

## Testing changes

If you are done with your changes or require any additional information to complete your task, pause the agent and ask for clarification / for me to test the changes. I will log in and click around the app and check if your task has been completed.