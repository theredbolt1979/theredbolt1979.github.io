# Life — Personal Workspace

**Current application version: 1.7.2.1**  
**Application type:** Single-file HTML/CSS/JavaScript Progressive Web App (PWA)  
**Hosting:** The project's existing GitHub Pages repository  
**Cloud backend:** Optional Arianet BaaS

Life is a personal workspace for organizing life areas, goals, projects, tasks, recurring activities, calendar events, references and reminders. The same PWA is used on desktop and mobile.

## Start here

- **[Project Guide & AI Handoff](docs/PROJECT_GUIDE.md)** — the authoritative living document for architecture, data, cloud synchronization, release history, known limitations, roadmap and how another AI agent should continue development.
- **[AI development rules](AGENTS.md)** — concise rules for anyone changing this repository.

## Current design principles

- Local-first: save on the device first; cloud synchronization is optional.
- Offline-capable: the service worker caches the application shell and optional sound assets, while workspace data remains in local storage.
- One application: desktop and mobile use the same source and deployment URL.
- Data safety: preserve existing records and relationships; export a JSON backup before storage-related changes.
- Minimal maintenance: keep the current vanilla JavaScript architecture and one GitHub repository unless a concrete need justifies a change.

## Current v1.7.2.1 capabilities

- Life-area navigation with an independently collapsible sidebar list and four collapsible overview pillars: Goals, Projects, Tasks and Info Vault.
- Shared record model for tasks, projects, goals, events, recurring activities, references, interests, milestones and inbox items.
- Universal rich-document editing with automatic saving.
- Task repeat schedules: daily, weekly, monthly and custom intervals.
- Current-day Scheduled work default for newly created tasks without a date.
- Browser-based reminder dialog and repeating alarm tone while Life is open; optional browser system notifications.
- Optional Arianet email/password authentication and cross-device workspace synchronization.
- Reminder notification settings, scheduled reminders and alert history are grouped inside Settings & backup.
- JSON workspace export and restore.
- Device-local Light/Dark themes and customizable accent colors.
- Foundational motion system with shared transitions, navigation, modal and sidebar transitions, record feedback, a per-device animation toggle, and Fast / Standard / Slow speed profiles that respect reduced-motion accessibility settings.
- Optional interface sound effects through a centralized `LIFE_SOUND` controller, with bundled local assets, a device-local enable/disable preference, offline sound caching and a separate reminder-alarm audio system.

## Quick deployment notes

This repository is a static PWA. There is no npm install, build command or third-party JavaScript CDN requirement in the current release. `index.html` is both the application source and the served application. `service-worker.js` controls application-shell caching and update prompts.

For an application-code release, use the latest repository state, replace the exact files supplied for that release, and commit them to the existing main branch. Do not create a second repository for routine testing. Keep the application version marker in `index.html` and `APP_VERSION` in `service-worker.js` aligned when the application shell changes.

A documentation-only change does not require an application version or service-worker cache bump.

## Security

Never commit personal workspace exports, passwords, authentication tokens, Arianet Service Keys or Secret Keys. Browser code may use only the Arianet Publishable Key or Anon Key, with Row Level Security enabled. See the Project Guide for the exact integration contract and setup notes.


### v1.7.2.1 hotfix

Corrected the interface-sound asset URL map to request the seven exact COMSE filenames already present in the repository's `/sounds/` folder. Filenames are URL-encoded (including `&` and `,`), and the service-worker cache version is incremented so GitHub Pages clients fetch the corrected application shell.
