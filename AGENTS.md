# Instructions for AI agents working on Life

Read `docs/PROJECT_GUIDE.md` before changing code. It is the living project handoff and contains the current verified architecture, data model, integration details, release history and limitations.

## Source of truth

1. The newest complete source package or current repository contents are authoritative for implementation details.
2. The Project Guide is authoritative for project intent, user decisions, constraints and historical context, but must be corrected if the actual source has changed.
3. If source and documentation disagree, inspect the source, explain the discrepancy, and update the Project Guide as part of the release.
4. Do not rely on old conversation summaries or filenames instead of inspecting the current package.

## Product and workflow rules

- This is an existing personal application. Do not rebuild it from scratch or migrate frameworks without an explicit user-approved reason.
- Preserve the current vanilla HTML/CSS/JavaScript PWA and its single-file `index.html` architecture for routine work.
- Keep local-first/offline behavior. Save locally before attempting cloud synchronization.
- Desktop and mobile are two presentations of the same PWA; do not create separate feature implementations unless required.
- The user prefers one main GitHub repository and manual ZIP/file uploads. Do not create extra repositories or introduce a multi-repository workflow for routine testing.
- Batch related small/medium improvements into coherent releases. Before a large or risky change, give a concise plan and identify dependencies and risks. Do not ask the user to approve details they have already approved.
- Prefer simple, low-maintenance services that can be reached reliably from the user's operating environment. Verify provider accessibility and pricing before introducing another external service.
- Keep explanations practical, plain-language and concise.

## Data safety

- Never reset, overwrite, migrate destructively, or silently discard user workspace data.
- Do not use personal workspace data as an automated test fixture. Use synthetic data.
- Preserve workspace schema compatibility. New fields should be optional and have safe defaults where practical.
- Do not change the localStorage key, workspace schema version, Arianet table, RLS policy, cloud merge rules or deployment path casually.
- Recommend a JSON export before changes involving persistence, synchronization, import/restore or record relationships.
- Never commit workspace JSON exports or secrets.
- Never put Arianet Service Keys or Secret Keys in browser code. Use only a Publishable Key or Anon Key with the existing RLS policy.

## Architecture guardrails

- `index.html` contains the inline CSS and application JavaScript, including Model, ReminderEngine, RichDocument, cloud synchronization and UI rendering. It is not a generated file in the current repository; it is the source and deployed app.
- Interface sound effects use the centralized `globalThis.LIFE_SOUND.play(eventName, fallbackCategory)` registry and bundled `/sounds/` assets. Do not add ad-hoc audio players. Keep interface sounds device-local and separate from the existing reminder-alarm audio controller and `alarmSound` setting.
- The sound asset map in `index.html` must match the exact, case-sensitive filenames in `/sounds/` (currently the seven original `COMSE_*` filenames, including punctuation and the `defalut` spelling). Keep `urlFor()` URL-encoding filenames, and update the service-worker cache path only if the `/sounds/` directory structure changes.
- `service-worker.js` caches the application shell, not workspace data.
- No build system, package manifest, npm dependency or automated test suite is included in the current repository.
- Avoid new runtime dependencies and CDNs. Keep the PWA usable when offline after the shell has been cached.
- Protect reminders, recurrence, rich-document autosave, cloud merge behavior, export/restore, and responsive life-area columns during unrelated work.
- Treat the old Windows desktop integration as legacy compatibility code only. The current GitHub Pages ZIP does not contain the old Python desktop service, launchers or background-agent package. Do not claim those components are part of the current deployment.

## Required workflow for each release

1. Inspect the complete latest repository ZIP/source, identify the actual version, and read the relevant code paths.
2. Summarize the intended behavior, affected components, data impact and risks. For multi-feature batches, group related work and identify dependencies.
3. Implement the smallest coherent change; avoid unrelated refactors.
4. Run checks that are possible in the environment: JavaScript syntax, manifest JSON, archive integrity, targeted logic tests and any available browser checks. Do not claim tests that were not run.
5. State what was tested in the development environment and what still requires the user's real PC/phone/browser.
6. Update `docs/PROJECT_GUIDE.md` every release: add a concise release-history entry and update architecture, behavior, limitations or roadmap only where changed.
7. Update `README.md` every release so its current version and user-facing capability summary match the delivered application. Keep it concise; the Project Guide remains the detailed changelog and technical handoff. Update `AGENTS.md` only when permanent development rules or workflow instructions genuinely change.
8. Package one clearly named release ZIP containing the actual modified files plus the updated `README.md` and `docs/PROJECT_GUIDE.md`, and provide exact manual GitHub upload/commit instructions.
9. Keep `globalThis.LIFE_APP_VERSION` in `index.html` and `APP_VERSION` in `service-worker.js` aligned for application-shell releases. Do not bump either for documentation-only changes.
10. Never provide an unverified download path or claim successful live Arianet/real-device testing unless it actually occurred.

## GitHub update workflow

The user maintains one main repository. Start from the latest repository ZIP or latest repository contents, not an old local ZIP. Replace only the exact files supplied by the release, upload them to their existing repository paths, and commit to the main branch. Do not upload `.bak` files, local workspace exports, credentials or unrelated files.

## Documentation cadence

- Initial foundation: `README.md`, `AGENTS.md`, and `docs/PROJECT_GUIDE.md`.
- Every future release: update `README.md` and the single living `docs/PROJECT_GUIDE.md`; the Project Guide carries the detailed release history.
- Update `AGENTS.md` only when permanent instructions change.
- No separate handoff document, architecture document, roadmap document or per-feature document is required unless the user explicitly asks for one or the project becomes too large for the consolidated guide.
