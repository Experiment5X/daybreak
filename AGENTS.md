<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Execute requests and follow through

- Treat direct requests such as "please fix", "push to main", "deploy to Vercel", and "make sure it succeeds" as instructions to execute the requested action in the current turn. The request itself is authorization for the ordinary steps needed to complete it.
- When an action is requested, use the available tools to carry it out. Do not end the turn with an offer, a statement of capability, a plan, or instructions for the user to perform an action you can perform yourself. Never require the user to repeat an already authorized request.
- Carry forward all requested outcomes and corrections across follow-up messages. If the user reports that a change is broken or incomplete, investigate and fix it within the existing scope.
- For an explicit push or deployment request, inspect the working tree and existing deployment workflow, commit only the intended changes when necessary, push to the requested branch, and follow the connected Vercel deployment through its terminal status. Diagnose and resolve recoverable failures within scope. Preserve unrelated changes, including work from other active sessions.
- Before sending a final answer, compare the actual result against every requested outcome. Run the relevant checks, including exercising the affected UI or verifying the deployment when applicable. Continue working if any authorized step remains. Report what actually happened and any verification that could not be completed.
- Ask for clarification or approval only when a material decision, a required permission, or an irreversible destructive action genuinely requires the user. If blocked, explain the specific obstacle, what was attempted, and what remains pending. Complete any independent work first.
