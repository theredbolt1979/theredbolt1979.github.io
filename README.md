# Life — Personal Workspace

**Current version: v1.23.1** · Static, vanilla HTML/CSS/JavaScript PWA · Hosted on GitHub Pages

Life is a local-first personal workspace for organizing responsibilities, plans, notes and personal information across desktop and mobile. It combines a Dashboard, Inbox, Calendar, Goals, Projects, Tasks, Notes and customizable Life Areas in one installable web app. Optional Arianet synchronization lets the same private workspace move between devices.

## Current capabilities

- Dashboard, Inbox, Calendar, global item views and customizable Life Areas.
- Shared Inbox/global Quick Capture with an Inbox-first type menu, direct Goal/Project/Task/Note creation, completion/reopening and drag classification into global item sections and Life Area destinations.
- Canonical Goals, Projects, Tasks and Notes with flexible parent/child hierarchy and related-record links.
- Dates, recurrence, priorities, reminders, type-wide and per-record completion controls, independently scoped Hide completed filters, shared sorting and progress views.
- Rich documents with structured formatting, lists, tables, code blocks, toggles, links and find/replace.
- Read-only record viewing, unified Properties, explicit editing, full-screen editor and native mobile/desktop layouts.
- Per-type icon defaults, per-record icon appearance, bundled offline fonts, optional interface sounds and motion controls.
- Dedicated Archive and configurable 30-day-default Trash, hierarchy reparenting and collapse controls, local-first persistence, JSON backup/restore, offline PWA shell and optional Arianet cloud sync.

The current release is **v1.23.1**, Hotfix 1 of 3 after Batch 14. It corrects completion availability and independent completed-item visibility. Hotfixes 2 and 3 cover the record-document/hierarchy layout and sidebar/navigation refinements; Batch 15 follows.

## Repository structure

```text
/
├── index.html              # Complete application source (HTML, CSS and JS)
├── service-worker.js       # PWA shell cache, updates and notification routing
├── manifest.webmanifest    # Installable PWA metadata
├── _headers                # Static-host headers
├── robots.txt
├── AGENTS.md               # Permanent AI development rules
├── README.md               # This landing page
├── docs/
│   └── PROJECT_GUIDE.md    # Detailed architecture, data model, roadmap and handoff
├── fonts/                  # Offline WOFF2 fonts and license texts
├── icons/                  # PWA icons
└── sounds/                 # Bundled interface sound assets
```

There is no framework, npm install, build pipeline or external JavaScript CDN in the supplied v1.23.1 source. `index.html` is the main application and deployment source.

## Documentation and handoff

- **[Project Guide](docs/PROJECT_GUIDE.md):** the single detailed source for architecture, data model, persistence, Arianet behavior, known limitations, complete agent-ready Batch 14–27 roadmap, dependencies, regression checklist and release history.
- **[AI development rules](AGENTS.md):** permanent implementation constraints and release/testing rules.

The Project Guide owns detailed roadmap specifications and release history. This README intentionally stays concise; do not copy the complete batch descriptions or the release chronicle here.

## Use and deploy

1. Open the repository's GitHub Pages URL in a modern browser. The app is designed for desktop and mobile.
2. For an install-like experience, use the browser's **Install app** or **Add to Home Screen** option when available.
3. To publish an update, commit/upload the intended repository files to the configured GitHub Pages branch and let the service worker deliver the new app shell. Keep `LIFE_APP_VERSION` in `index.html` and `APP_VERSION` in `service-worker.js` synchronized.
4. Before any release that changes workspace data, validation, relationships, storage or synchronization, export a JSON backup and follow the migration/testing requirements in the Project Guide.

No build step is required for the current source package.

## Storage, sync and privacy

Life saves to browser-local storage first and can continue working offline after the PWA shell has been cached. Without cloud sync, each browser/device has its own local workspace. Arianet sync is optional and uses the existing authenticated single-user workspace row and Row Level Security policies.

Never commit personal workspace exports, passwords, access tokens, Arianet Service/Secret Keys or private backups. Only the configured Arianet Publishable/Anon key may be used by the browser client, with RLS enabled. The detailed guide documents the current sync limitations and security rules.

## Current release summary — v1.23.1

Hotfix 1 gives each completable item type a true Enable completion master and each record an independent completion opt-out; disabled records have no checkbox or Complete/Reopen substitute. Hide completed is independently persisted for global category lists, each Life Area/category and each record child list. Existing completion history is preserved, disabled Tasks are excluded from calculated progress, and the workspace schema remains v1. Hotfixes 2 and 3 remain for the record-document/hierarchy layout and sidebar/navigation refinements. See the Project Guide for exact implementation and verification limits.

## Roadmap

The approved roadmap is organized into three phases:

- **Core workflow (13–16):** Inbox capture, delivered item properties/hierarchy/Archive/Trash, recurrence and Calendar correctness, Life Area organization.
- **Workspace and productivity (17–23):** navigation/Dashboard, Work/University templates, focus tools, habits, personal trackers/mood, insights, editor/profile customization.
- **Integrations and optional expansion (24–27):** weather, automatic calendar integration, Farsi localization and an optional personal music player.

The complete feature requirements, implementation notes, acceptance tests and dependencies exist only in `docs/PROJECT_GUIDE.md`. Whiteboard/Mind Palace, embedded websites, multiple document windows and the parked Android/desktop capture widgets remain deferred and are not part of these batches.
