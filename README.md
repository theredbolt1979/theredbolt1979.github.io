# Life — Personal Workspace

**Current application version: 1.8.0**  
**Application type:** Single-file HTML/CSS/JavaScript Progressive Web App (PWA)  
**Hosting:** The project's existing GitHub Pages repository  
**Cloud backend:** Optional Arianet BaaS

Life is a local-first personal workspace for organizing life areas, goals, projects, tasks and reference information. The same installable PWA runs on desktop and mobile.

## Start here

- **[Project Guide & AI Handoff](docs/PROJECT_GUIDE.md)** — the living source for architecture, data, cloud synchronization, release history, limitations and the development workflow.
- **[AI development rules](AGENTS.md)** — permanent rules for changing the existing application safely.

## Product structure

- Dashboard, Inbox and Calendar.
- Life areas with independently configurable visibility for Goals, Projects, Tasks and Info Vault.
- Four main record sections: Tasks, Projects, Goals and Info Vault (references).
- Repeat-enabled tasks; recurring behavior is configured on a task rather than created as a separate new item type.
- Rich documents and notes attached to records.
- Reminders, alert history and notification settings inside Settings & backup.
- JSON workspace export and restore.
- Optional Arianet account sign-in and cross-device workspace synchronization.
- Device-local Light/Dark themes, accent colors, motion settings and interface-sound controls.

## v1.8.0 capabilities

- Inline quick-add bars on Tasks, Projects, Goals and Info Vault, replacing redundant top-right creation buttons.
- Consistent filter tabs across the four main sections. Tasks, Projects and Goals support active/completed and date-based filters; Info Vault supports all, active and completed references.
- Checkboxes for Tasks, Projects, Goals and References, with a distinct type icon beside each checkbox. Completed projects and goals reopen to their previous status.
- A direct item-type choice menu that removes the extra nested dropdown interaction.
- New Calendar entries are created as scheduled tasks.
- Obsolete types (Calendar event, Recurring activity, Interest / possibility and Milestone) are no longer offered for new records. Existing records of those types are preserved in workspace data and backups; they are not silently deleted or rewritten.

## Design and deployment principles

- **Local-first:** save on the device first; cloud synchronization is optional.
- **Offline-capable:** the service worker caches the application shell and optional sound assets, while workspace data remains in local storage.
- **One application:** desktop and mobile use the same source and deployment URL.
- **Data safety:** preserve existing records and relationships; export a JSON backup before storage-related changes.
- **Minimal maintenance:** retain the current vanilla JavaScript architecture and one GitHub repository unless a concrete need justifies a change.

There is no npm install, build command or third-party JavaScript CDN requirement. `index.html` is both the application source and the served page. `service-worker.js` controls application-shell caching and update prompts.

For each release, start from the latest complete repository, replace only the files supplied for that release at their existing paths, and commit them to the existing main branch. The release package includes the modified application files plus an updated `README.md` and `docs/PROJECT_GUIDE.md`. Do not upload personal workspace exports, credentials, backups or unrelated files.

Keep the application version marker in `index.html` and `APP_VERSION` in `service-worker.js` aligned when the application shell changes. Do not bump versions or touch unrelated files for documentation-only or non-versioned changes.

## Security

Never commit personal workspace exports, passwords, authentication tokens, Arianet Service Keys or Secret Keys. Browser code may use only the Arianet Publishable Key or Anon Key, with Row Level Security enabled. See the Project Guide for the exact integration contract and setup notes.
