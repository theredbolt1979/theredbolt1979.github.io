# Life — Permanent AI Development Rules

**Current baseline: Life v1.14.0.** The Project Guide and README contain the full release history and 12-batch roadmap.

Read `README.md` and `docs/PROJECT_GUIDE.md` before planning or changing the application. Then inspect the newest complete repository ZIP and actual source files. The source is authoritative for implementation; the Project Guide is the durable record of product intent, architecture, constraints, roadmap and release history.

## Preserve the existing architecture

- Life is a static, vanilla HTML/CSS/JavaScript PWA. `index.html` contains the complete application, embedded CSS and inline JavaScript. `service-worker.js` owns the PWA shell cache, update activation and notification routing.
- Do not rebuild the app, introduce a framework, split files into modules, add npm/build tooling or load third-party scripts/CDNs unless the user explicitly approves an architectural proposal.
- Preserve the one-repository, manual GitHub Pages deployment workflow.
- Keep local-first persistence. Local save must not depend on Arianet being reachable.
- Workspace schema is version 1. Do not change schema versions, storage keys, cloud table shape or merge semantics without a migration and compatibility plan.

## Protect canonical data and relationships

- `Model` is the authority for workspace validation, normalization, record creation, dates, recurrence, relationships and persistence. Reuse it instead of implementing parallel data rules in the UI.
- Areas and items are canonical records stored once. Views may project the same record into multiple contexts; do not duplicate records to simulate hierarchy or categorization.
- `areaIds` links records to Life Areas. `relatedIds` represents general record associations. `parentId` is the separate optional structural parent link.
- As of v1.12.0, the only active hierarchy types are Goal (`goal`), Project (`project`), Task (`task`) and Reference (`reference`). Any of those four can contain any other, including same-type nesting. Standalone records remain valid. Inbox and legacy types remain outside the universal hierarchy picker. Preserve invalid/self/cycle validation and do not silently discard records.
- The universal Add item bar is the shared contextual creation interface on Life Areas, global item sections, item detail pages and the record editor. Keep its type choices, parent context, area inheritance, keyboard behavior and unfinished-draft protection consistent across surfaces.
- Shared sorting is controlled by optional `settings.sortOrders` for Goal, Project, Task and Reference. Preserve its validator defaults and existing cloud-settings synchronization; keep sorting controls consistent across global sections, Life Area views and item child lists. “Original order” is the stored array order, not a user-managed drag-order system.
- Route every destructive confirmation through the existing `item.delete.warning` sound (`COMSE_02.before_deletion_negative_warning_popup.wav`) when the confirmation opens for permanent record deletion, Life Area deletion or workspace reset. Use non-blocking in-app confirmation dialogs rather than native `window.confirm()` for these actions so media can load/play before the user confirms. Do not play the deletion warning for backup restore or Archive. Preserve the centralized `LIFE_SOUND` enable/volume controls; never bypass the user's sound-off preference.
- Keep every interface sound, including `item.delete.warning`, inside the centralized `LIFE_SOUND` controller. When Web Audio is available, use the shared `AudioContext` -> `fetch` -> `decodeAudioData` -> `AudioBufferSourceNode` pipeline for all sounds so the existing pointer/keyboard unlock mechanism applies consistently. Do not special-case the deletion warning through a standalone HTMLAudio player. HTMLAudio may remain a fallback only when Web Audio is unavailable or a sound cannot be decoded/started, and it must play the same requested asset. Never substitute a generic click for a failed destructive warning. Preserve the user device-local sound enable/volume preferences.
- When a bundled sound asset is replaced under the same filename, bump both the service-worker sound cache namespace (`SOUND_CACHE_NAME`, currently `sounds-v3`) and a version query on that asset URL. Sound assets are cached separately from the app shell and a same-name stale response can otherwise persist. Keep the warning asset in `sounds/` at the exact case-sensitive path referenced by the central `Sound` registry; do not create feature-specific audio players.
- Permanent record deletion must not cascade-delete children. Preserve/promote direct children under the existing behavior, and provide the v1.13.0 five-second in-memory Undo snapshot that restores the deleted record, its original position, direct-child parent links and affected `relatedIds`. Pending deletions are undone newest-first (LIFO); the snapshot expires after five seconds and is intentionally lost on reload. Clear pending Undo snapshots before workspace reset or backup restore. Archive, life-area deletion and workspace reset are not covered by record Undo.
- Preserve old workspace exports and legacy records. Export a JSON backup before changes that could affect workspace data.

## Preserve existing subsystems

- Dates use the canonical `dates[]` field and local wall-clock values. Keep `due` / `scheduled` compatibility mirrors and legacy normalization intact.
- Reminders, browser alarms, NotificationDelivery and Web Push are separate from the display-only Live Clock. Do not rebuild or casually change Arianet Cron, SQL dispatcher, webhook, Function, VAPID configuration or reminder delivery.
- Cloud synchronization uses the existing Arianet Auth/REST client, local-first save path, polling and timestamp/tombstone merge. Never put Service Keys, Secret Keys, passwords or tokens in browser code or repository files; only the configured Publishable/Anon key may be used client-side with RLS enabled.
- Use `globalThis.LIFE_MOTION` for interface motion and `globalThis.LIFE_SOUND` for interface sound feedback. Keep the reminder alarm audio independent.
- Rich documents use the existing `RichDocument` structured JSON adapter and native `contenteditable`; do not assume Tiptap or other packages exist.
- Existing records open in `editorContext.mode === 'view'`: render a read-only title, property summary and structured document; do not create a title input, editable property popovers or `contenteditable` until the user clicks the title/content area or explicit Edit. New record drafts start in `edit` mode. Keep `saveRecordDraft()` and `flushDocumentSave()` guarded in view mode so they never call `formRecord()` on absent controls. Preserve the existing autosave/Save & close path in edit mode. Embedded document links in view mode must remain navigable rather than being intercepted as edit clicks.
- The record editor's Full screen control uses the existing dialog plus the `document-fullscreen` CSS class; do not create a second editor or rely on the browser Fullscreen API. Preserve the state when switching view/edit within one open session. Escape exits full-screen first without closing; the next Escape follows the existing save/close flow.
- Per-type icon appearance is stored in workspace `settings.itemAppearance`, normalized/defaulted by `Model.fresh()` and `Model.validate()`, and therefore included in JSON backups and existing Arianet settings sync. Use the `itemIcon()` renderer and `Model.itemIconNames` allowlist for item-type symbols; keep icon paths bundled in the existing source and do not add an external icon package. Empty `color` means inherit the theme color; otherwise accept only validated `#RRGGBB`. Preserve the existing theme/accent/motion/sound device-local preferences as separate settings.
- `showCheckbox` is presentation-only for `Model.completableTypes`. If hidden, keep completion available through the row's distinct Complete/Reopen action and the view-mode editor's Mark complete/Reopen control. Never remove completion status, timestamps, recurrence behavior or progress recalculation when hiding the checkbox. Do not show a checkbox setting for non-completable types. Per-record icon overrides are not implemented; do not add them unless separately commissioned.

## Testing and honest reporting

- There is no configured automated test suite or CI pipeline. Run targeted checks for the changed code: extract and `node --check` all inline scripts, check `service-worker.js`, parse CSS and the manifest when present, inspect ZIP integrity, and run synthetic Model/merge tests where useful.
- Use browser interaction tests when available, especially for record-editor save/close, contextual Add, hierarchy, dates, responsive layout and service-worker-sensitive changes.
- Clearly separate static checks, synthetic browser tests, live Arianet tests and physical PC/phone tests. Never claim a live service or physical device was tested when it was not.
- Keep changes minimal and regression-focused. Do not silently change unrelated UI or product behavior.

## Release and documentation workflow

- Update `LIFE_APP_VERSION` in `index.html` and `APP_VERSION` in `service-worker.js` together for application-shell releases.
- Every release must update `README.md` and the same `docs/PROJECT_GUIDE.md`, including the current version, implemented features, testing evidence, known limitations, release-history entry and the complete 12-batch product roadmap. Keep the next planned batch explicit. Do not create a new documentation file for each release.
- Include this `AGENTS.md` in the handoff/release package when the repository contains it. Package only files actually modified or needed for the release; never include personal workspace data, credentials or backups.
- The agreed roadmap is: Batch 1 Quick fixes (complete); Batch 2 Manual arrangement (complete); Batch 3 Date/time experience (complete); Batch 4 Hierarchical architecture including universal item creation (complete); Batch 5 Safe deletion (complete in v1.13.0); Batch 6 Unified sorting (complete in v1.13.0); Batch 7 Item viewing/editing modes and fullscreen (complete in v1.14.0); Batch 8 staged rich text editor (**next**); Batch 9 per-type item icons and checkbox visibility (complete in v1.14.0). Batches 7 and 9 were intentionally combined into v1.14.0 at the user's request. Batch 10 welcome greeting/jingle; Batch 11 animated visual elements; Batch 12 embedded music player. Dashboard resizing, per-record icon overrides and additional editor capabilities remain deferred extensions.
- Do not implement future batches until the user commissions them. Batch work should be coherent, tested and documented before proceeding.


## Release documentation and handoff

- For every release and hotfix, update `README.md` and `docs/PROJECT_GUIDE.md` alongside the application source. Keep the complete 12-batch roadmap, current baseline, next planned batch, deferred extensions, release history, known limitations and honest test evidence current so a new chat can resume without the old conversation.
- Update `AGENTS.md` whenever permanent development rules or architectural guardrails change. Include the updated `AGENTS.md` in release packages when it changes.
- Package the exact modified files plus updated documentation and any required user-supplied assets, preserving repository-relative paths. Never omit an asset that the source references.

## Sound asset verification

- For a sound-related release, verify the exact case-sensitive asset path and file bytes, confirm the central `LIFE_SOUND` event maps to that asset, and test that the user's device-local sound preference and volume still apply. If the file is replaced under the same filename, bump both the asset URL version and `SOUND_CACHE_NAME`.
- For deletion-warning changes, verify permanent record deletion, Life Area deletion and workspace reset each play the warning when their non-blocking confirmation opens. Archive and backup restore must remain excluded. Do not claim audible browser/device playback unless it was actually tested; distinguish a controller/URL logic test from an interactive playback test.
- All interface sounds should share the same Web Audio path whenever available. Test actual `AudioContext.resume()`, `decodeAudioData()` and `AudioBufferSourceNode.start()` in a real browser; mocked `HTMLAudio.play()` calls alone are insufficient evidence of audible playback.
