# Life — Project Guide & AI Handoff

> **Single source of detailed project knowledge.** This is the authoritative living guide for product intent, architecture, data behavior, implementation constraints, the complete agent-ready roadmap, regression expectations and release history. `README.md` is intentionally a short repository landing page; it is not a second copy of this guide.

**Documentation updated:** 29 December 2026  
**Application baseline:** v1.22.1  
**Implementation status:** Batch 13 and its v1.22.1 capture/classification refinement are delivered; Batch 14 is next and is not commissioned merely because the roadmap is approved.

## 1. Current project state

| Field | Current verified position |
|---|---|
| Application | Life — Personal Workspace |
| Application version | **1.22.1** |
| Source baseline | Supplied v1.22.0 repository snapshot, refined here to v1.22.1; app and service-worker markers now both read `1.22.1` |
| App type | Static, vanilla HTML/CSS/JavaScript Progressive Web App (PWA) |
| Main source | `index.html` (embedded HTML, CSS and JavaScript) |
| PWA worker | `service-worker.js` |
| Hosting | One GitHub Pages repository; manual commit/upload workflow |
| Cloud backend | Optional Arianet Auth + REST synchronization |
| Workspace schema | Version 1 |
| Runtime dependencies | No JavaScript package manager, build step, framework or external script/CDN in the supplied source snapshot |
| Next roadmap batch | Batch 14 — Item management and hierarchy (not yet commissioned) |

**Scope of v1.22.1:** capture and Inbox classification refinement only; the original Batch 13 capability remains delivered. The vanilla PWA architecture, workspace schema v1, storage key, Arianet backend and sync protocol remain unchanged. Batch 14 and later roadmap work remain outside this release.

## Documentation structure and maintenance policy

Keep one authoritative detailed guide and one concise README:

- **`docs/PROJECT_GUIDE.md`:** current project state, source architecture, canonical data model, persistence and synchronization behavior, permanent engineering guardrails, implemented capabilities, known limitations, the full roadmap with implementation-ready agent instructions, dependencies, regression checklist, release history and handoff procedure.
- **`README.md`:** GitHub landing page. It should answer what Life is, what is currently implemented, how the repository is structured, how to deploy/use it, where the detailed guide and agent rules are, and what the next roadmap batch is. It may summarize roadmap phases and the current release; it must not reproduce detailed batch specifications or a per-release chronicle.
- **`AGENTS.md`:** concise permanent coding and release rules. Update it only when a lasting engineering rule or architecture constraint changes. Do not copy the full roadmap or release history into it.

### Five-release detail rule

Keep full release notes for the **five newest shipped application releases** in this guide. When a sixth release is added, condense the oldest of those five entries into a **2–4 line historical milestone** and add the new release as a full entry. The README keeps only the latest release summary, not the five-entry history.

This is a rule about release-specific narrative, not a limit on technical memory. Move enduring facts—data migrations, compatibility rules, merge semantics, architectural choices, known constraints and test requirements—into the permanent sections of this guide before condensing a release entry. Never discard a technical rule merely because its originating release is now older than five releases.

---

## 2. Read this first

Life is an existing personal life-management application. Continue it
incrementally; do not rebuild it, split it into a framework, or replace
its storage model merely for stylistic reasons.

**Source authority:** the newest complete repository ZIP and actual
source files determine what is implemented. This guide records the
product intent, architecture and release behavior through v1.22.1. If a
later source package differs, inspect the difference and update this
guide rather than blindly trusting old notes.

The user wants:

-   One web application that works on desktop and mobile using the same
    GitHub Pages address.
-   Local-first saves and offline access, with optional cloud sync
    between devices.
-   A simple, low-maintenance personal system, not a multi-user SaaS
    product.
-   One main GitHub repository and manual update instructions; avoid
    extra repositories and unnecessary setup.
-   Related improvements batched into sensible releases instead of many
    tiny update cycles.
-   Plain-language explanations and clear disclosure of what has and has
    not been tested.
-   Providers and services checked for accessibility from the user's
    environment before adding dependencies; service availability can
    differ in Iran.

Do not include personal workspace data, credentials, API tokens,
passwords or private backups in this repository or handoff.

## 3. Product overview

Life organizes a person's responsibilities and plans into a shared
workspace:

-   Dashboard, Inbox and Calendar.
-   Inbox and global Quick Capture share a title-first capture workflow with direct canonical type selection and optional Life Area, priority and date assignment.
-   Life areas.
-   Goals, Projects, Tasks and Info Vault (references), now with
    optional Goal → Project → Task parent-child structure and unlimited
    nested task subtasks.
-   Repeat-enabled Tasks, Projects, Goals and Info Vault references;
    recurrence advances the same canonical record using its due or
    review date.
-   Calendar views for scheduled work and deadlines; new Calendar
    entries create scheduled tasks.
-   Existing legacy event, recurring-activity, interest and milestone
    records remain preserved for compatibility.
-   Rich documents/notes attached to records.
-   Reminders and alert history, now grouped inside Settings & backup.
-   Sidebar life-area list can be collapsed as a whole; each individual
    area retains its independent expansion state.
-   JSON export and restore.
-   Optional Arianet account sign-in and cross-device workspace
    synchronization.

Core product principle: comprehensive coverage, simple operation.
Records should be canonical and linked; don't duplicate records to make
them appear in multiple views.

## 4. Repository layout and actual source architecture

The current v1.22.1 repository retains this structure:

``` text
repository-root/
├── index.html                 # Entire app: HTML, embedded CSS and inline JS
├── service-worker.js          # PWA shell cache, update activation, notification click routing
├── manifest.webmanifest       # Installable PWA metadata and icons
├── _headers                   # Static-host cache/security headers
├── robots.txt
├── README.md
├── AGENTS.md                  # AI development rules
├── docs/
│   └── PROJECT_GUIDE.md       # This living project/handoff document
├── fonts/                     # Bundled offline WOFF2 UI fonts and license texts
├── sounds/                    # Bundled interface sound WAV assets
└── icons/
    ├── icon-180.png
    ├── icon-192.png
    ├── icon-512.png
    └── icon-maskable-512.png
```

The source ZIP has no separate `app.js`, `model.js`, `style.css`,
`reminders.js`, `rich_editor.js`, Python launcher, package manifest,
build script or configured test suite. Do not assume files from older
desktop packages are present. The current `index.html` is both the
maintainable application source and the deployed page; there is no build
step.

### 4.1 Main code regions in `index.html`

Approximate source organization in the current v1.22.1 file (line
numbers can change):

  ---------------------------------------------------------------------
  Region                             Responsibility
  ---------------------------------- ----------------------------------
  Document head and CSS              Global design tokens, panels,
                                     forms, layout and responsive
                                     styles

  `LIFE_APP_VERSION` marker          Current app version (`1.22.0`)

  `Model` IIFE                       Workspace defaults, validation,
                                     local/desktop persistence, record
                                     relationships, dates, recurrence
                                     and derived views

  `ReminderEngine`                   Converts reminder definitions into
                                     scheduled jobs

  `NotificationDelivery`             Browser Notification API and
                                     service-worker notifications

  Browser alarm functions            In-app modal, repeating Web Audio
                                     tone, acknowledgement and
                                     one-second reminder tick

  Cloud functions                    Arianet Auth, session refresh,
                                     REST requests, workspace merge and
                                     sync scheduling

  `RichDocument`                     Normalizes document JSON and
                                     converts it to/from safe
                                     HTML/plain text

  Motion bootstrap/controller        Device-local general motion
                                     preference, shared animation
                                     primitives and lifecycle
                                     transitions

  `IconMotion` controller            Separate device-local,
                                     event-driven SVG
                                     micro-interactions layered over
                                     the resolved icon presentation

  UI/application controller          Rendering, pages, modals, record
                                     editor, delegated events and
                                     settings

  Final PWA bootstrap                Registers the service worker and
                                     displays the safe update prompt
  ---------------------------------------------------------------------

The application uses vanilla JavaScript, template-string rendering and
delegated DOM event listeners. `render()` rebuilds the visible shell and
`content()` selects the current page. Because a full render replaces the
sidebar DOM node, `render()` now tracks the last manually observed
scroll position and the last position applied to the replacement node.
It restores the saved position after replacing the shell, while
distinguishing a genuine user scroll from browser clamping when the
sidebar is collapsed or temporarily has a shorter scroll range. This
preserves the user's position through navigation, settings changes and
collapse/expand without introducing a second navigation or storage
system. Page builders create the dashboard, task list, calendar,
life-area views, record details and settings. Reminder notification
settings, optional legacy background-agent controls, scheduled reminders
and alert history are rendered inside Settings & backup rather than as a
separate sidebar destination. Actions are dispatched using `data-act`
attributes.

The app's CSS is embedded in `index.html`. The same responsive UI is
used on wide desktop, tablet and mobile layouts; there is no separate
mobile app. Existing records now open in a default read-only document
view; clicking the title or description/content area, or choosing the
explicit Edit control, rebuilds the same editor in edit mode. New
records open directly in edit mode. View mode renders static property
summaries and safe structured-document HTML; it does not create a title
input, property popovers or a `contenteditable` surface, and its
close/cancel path does not parse or save a form draft. Edit mode retains
the existing autosave, Save & close and property controls. The record
modal has a Full screen control that expands it to the application
viewport; Escape exits full-screen first, while a second Escape follows
the normal close/save path. The record editor's property strip is
generated by `documentPropertyChips()` and `documentPropertyChip()`:
content-sized controls share one horizontal row on desktop, with normal
13px selected-value text and 10px muted descriptors rather than
shrinking all controls into seven equal-width columns. Narrow screens
use a readable two-column layout. Status and Priority choices are
rendered as direct choice lists. The Links popover edits canonical
`areaIds` and `relatedIds`; the Needs attention toggle continues to use
the existing `flag` field. In the mobile item-editor footer, Delete
remains visible while Archive stays hidden to preserve space. The
universal `.quick-add-form` container intentionally does not create a
high-priority stacking context. The editor `.document-property-bar` sits
above it, so Status/Dates/Priority/Repeat/Reminder/Links popovers are
not covered by the Add item bar; the quick-add type menu retains its own
elevated `z-index` when opened. This layering contract was corrected in
v1.12.1.

The Calendar uses the canonical `Model.calendar(db)` projection for
timed and date-only entries. `liveClockEntries()` derives time-specific
entries from that projection and `liveTimelineContents()` renders a
twelve-hour window centered on the browser's local system time. A fixed
NOW marker remains at the midpoint while tick labels and event positions
are adjusted every second; the event set is refreshed once per minute
and on window focus/foreground. Entries with identical timestamps are
vertically stacked at the shared time position, retain independent click
targets, and are clamped within the visible timeline track. The same
renderer is used in the collapsible right sidebar and the Calendar's
Today view. The right mini calendar has its own `miniCalMonth`
navigation state, independent of the main calendar's `calDay`. Dashboard
panels are rendered from `settings.zoneOrder` while their existing
visibility switches remain in `settings.zones`; the drag controller
reorders the visible panel slots without resizing panels. The dashboard
Life Overview, Manage Life Areas list and sidebar all render life areas
from the same canonical ordered `db.areas` array.

### 4.2 Important internal modules

-   **`Model`**: central data rules and storage. Treat this as the
    canonical workspace model. It validates flexible `parentId`
    relationships among Goals, Projects, Tasks and References, indexes
    children, traverses descendants and calculates task-based progress.
    It also normalizes optional item `parentId` relationships, indexes
    children, traverses descendants and calculates automatic Project
    progress.
-   **`ReminderEngine`**: computes reminder jobs from record dates and
    reminder anchors.
-   **`NotificationDelivery`**: displays best-effort system
    notifications when browser permission is granted.
-   **Browser alarm controller**: manages pending alarm entries, dialog
    acknowledgement and repeating sound.
-   **Cloud functions**: use Arianet Auth and REST endpoints directly
    through `fetch`; no SDK or external client package is loaded.
-   **`RichDocument`**: uses the browser's built-in `contenteditable`
    engine and a strict JSON normalizer. It is not the Tiptap package.
-   **`Motion`**: centralized interface motion controller. Use
    `globalThis.LIFE_MOTION.enter(element)` for a new element's entrance
    or `globalThis.LIFE_MOTION.leave(element, callback)` before removing
    a component. Use the existing shared CSS classes for controls and
    panels; avoid feature-specific one-off animation code.
-   **`Sound`**: centralized interface sound controller, exposed as
    `globalThis.LIFE_SOUND`. Use
    `LIFE_SOUND.play(eventName, fallbackCategory)` for interface
    feedback; do not create feature-specific audio players. The reminder
    alarm has a separate controller and must remain independent.

Do not casually extract modules or change the single-file architecture
as part of a feature release. A deliberate modularization proposal would
need to explain deployment, offline, and backward-compatibility effects
and receive user approval.

### 4.3 Appearance preferences (v1.7.0)

The application now supports manually selected Light and Dark themes
plus accent-color customization. These are presentation preferences, not
workspace data. They are stored in a separate, path-scoped browser
`localStorage` key: `life.appearance.v1@<base-path>`. They are
intentionally excluded from `Model`, workspace JSON exports, the Arianet
`life_workspaces` row and cloud merge logic. Each device/browser can
therefore use a different theme and accent without changing the other
device.

The initial preference is seeded once from the device's current
color-scheme preference to preserve the appearance the user already sees
on first upgrade; after that, the saved Light/Dark selection is manual
and does not continue following OS theme changes. The default accent is
Life green, with Forest, Ocean, Teal, Violet, Amber, Rose and a custom
color-picker option. Accent foreground contrast is selected
programmatically, and the soft highlight color is derived from the
chosen accent. The current theme also updates the browser `theme-color`
meta tag. v1.20.0 extends this same device-local preference record with
`font=system|inter|lifeSans`; existing installations without a font
field resolve to `system`. Inter and Life Sans are locally bundled WOFF2
subsets and are loaded only when selected. System default remains the
initial/default font.

Implementation is a small pre-paint bootstrap in the document head plus
the Appearance panel in Settings & backup. CSS design tokens define the
theme palettes; no framework, library, server, database migration or
service integration is required.

### 4.4 Motion system (v1.7.1; timing refined in v1.7.1.1 and profiles added in v1.7.1.2; semantic SVG interactions added in v1.20.0, generalized in v1.20.1 and given expression controls in v1.20.2; settings hotfix in v1.20.3 and v1.20.4)

The application now has a shared, application-level motion layer rather
than one-off animations attached to individual records. It consists of:

-   A pre-paint bootstrap that reads the device-local enabled/speed
    preferences and sets `html[data-motion]` and
    `html[data-motion-speed]` before the UI appears.
-   Central CSS timing/easing tokens and reusable keyframes. The Fast
    profile preserves v1.7.1.1 timings (170/260/350ms); Standard uses
    210/325/400ms; Slow uses 255/390/450ms. These represent fast,
    standard and slow categories, not individual animation controls. All
    profiles retain the same easing curves and animation geometry so the
    interface keeps a consistent character.
-   Shared transitions on standard controls and existing reusable UI
    patterns (buttons, inputs, panels, record rows, life-area
    cards/pillars, property chips and status menus). New features using
    these patterns inherit their interaction feedback automatically.
-   A small `Motion` controller, also exposed as
    `globalThis.LIFE_MOTION`, for deliberate lifecycle effects: page
    entry, modal open/close, mobile navigation drawer and
    contextual-panel open/close, record enter/complete/reopen/remove,
    and collapsible-region reveal/hide. Future UI patterns can use
    `LIFE_MOTION.enter(element)` or
    `LIFE_MOTION.leave(element, callback)` rather than writing
    independent animation code.
-   Explicit transition calls only for navigation and the relevant
    interaction. Ordinary `render()` calls caused by unrelated data
    changes do not animate the entire page, and there is no blanket
    `MutationObserver` that would replay effects on every rerender.

The animation preference is stored separately in
`life.motion.v1@<base-path>`, not in `Model`, workspace exports, or
Arianet. v1.20.0 adds a second, independent preference
`life.animated-icons.v1@<base-path>`, enabled by default for existing
and new installations. It controls only the semantic SVG effects; it
does not rewrite or merge with the general motion preference.
`IconMotion` is exposed as `globalThis.LIFE_ICON_MOTION`. In v1.20.1 it
animates the individual SVG path elements through a shared interaction
effect, with small shape-specific refinements for folder, task, goal,
calendar, Dashboard, Inbox and Settings icons. v1.20.2 adds three
expression profiles: Subtle exactly retains the v1.20.1 motion amplitude
and timings (including the selected general motion speed); Normal
increases movement by about 30% and animation duration by 25%;
Expressive increases movement by about 50% and duration by 50%. The
controller sets shared CSS custom properties at trigger time for motion
amplitude, part stagger and per-shape durations. The Settings →
Appearance → Animated icons section includes the selector, a live SVG
preview and Replay control. The expression is saved in the existing
path-scoped `life.animated-icons.v1@<base-path>` preference object
beside `enabled`, so older `{enabled: boolean}` values still default to
Subtle without migration. The deletion effect is excluded from profile
scaling and remains unchanged. Sidebar navigation queues an effect for
the actual selected destination across the full sidebar rather than
special-casing Projects. Clicking a record or opening/changing its icon
picker similarly animates the currently resolved icon, including
per-record custom icons. Completion/reopen use a short, smoother path
effect. The deletion animation remains unchanged. It does not observe
DOM mutations and does not replay animations on ordinary renders. It
requires the general `LIFE_MOTION` controller to permit motion and also
yields to `prefers-reduced-motion`. Turning this toggle off preserves
the same static SVG presentation. Motion is enabled by default and can
be disabled per device in Settings & backup → Appearance. Fast is the
migration default, preserving the previous v1.7.1.1 experience for
existing installations that have no saved speed value. Users can choose
Fast, Standard or Slow in Appearance; the selected profile and enabled
toggle are saved together on that device only. Existing
`{enabled: boolean}` preference records remain compatible. The operating
system's `prefers-reduced-motion` setting always takes priority and
disables both the animation toggle and profile controls while active.
The existing reminder alarm dialog and sound scheduling are kept outside
the general modal/motion lifecycle; the alarm's existing visual pulse
remains independent of the general motion toggle, while system
reduced-motion is respected. No external animation library, npm package,
build step, database migration or cloud change is introduced. In v1.20.0
`IconMotion` is a presentation-only layer: it consumes the SVG resolved
by `itemIcon()` and does not write icon choices or colors.

### 4.5 Interface sound system (v1.7.3)

The interface sound layer is centralized in the single application
script and exposed as `globalThis.LIFE_SOUND`. New interactions should
call `LIFE_SOUND.play(eventName, fallbackCategory)` rather than
constructing their own audio elements or `AudioContext`. Known event
names resolve through a central registry; unknown future events can
request a semantic fallback category such as `interaction`, `creation`,
`confirmation`, `completion`, `reversal`, `destructive`, `navigation`,
`tab`, `modalOpen`, `modalClose`, `toggleOn`, `toggleOff` or `toast`. If
an event or category is not recognized, the controller falls back to the
default click sound.

The bundled audio assets are in `/sounds/`. The selected assignments
are: - `COMSE_00.defalut_click_&_navigation.wav`: generic button
interaction. - `COMSE_08.short_and_deep_jingle.wav`: task reopening and
reversal/restore feedback. - `COMSE_11.light_jingle.wav`: new item or
area creation. - `COMSE_02.before_deletion_negative_warning_popup.wav`:
before destructive confirmation prompts. -
`COMSE_10.task.goal,project_completed.wav`: task, goal and project
completion. - `COMSE_01.general_confirmed.wav`: successful
save/confirmation. - Page navigation, tab changes, modal opening/closing
and ordinary clicks all use `COMSE_00.defalut_click_&_navigation.wav`;
the original `COMSE_03.speedy_transition.wav` file remains in the
repository but is no longer assigned to an interaction. - Toggle-on,
successful saves and concise toast feedback inherit
`COMSE_01.general_confirmed.wav`.

The global sound preference is stored separately in
`life.sound.v1@<base-path>`. It is device-local and excluded from
`Model`, workspace exports, Arianet synchronization and the
reminder-alarm setting. The default is disabled; users enable or disable
it in Settings & backup → Appearance. The same saved preference now also
contains a master volume value (0--125%), defaulting to 100% so existing
installations retain their previous sound balance. The Appearance panel
includes a volume slider: 0% mutes interface effects, 100% preserves the
existing per-sound balance, and 125% provides a modest boost while
keeping the loudest configured effect below full-scale. No sound-pack
selector or custom upload interface is included. Per-asset gain levels
remain balanced centrally in the controller.

Playback uses the native Web Audio API with an HTMLAudio fallback only
when Web Audio is unavailable or cannot load/decode/start a particular
asset. The controller preloads and decode-caches all short assets,
unlocks the shared `AudioContext` after a user gesture, limits excessive
overlap and fades the playback envelope slightly to avoid abrupt clicks.
Browser autoplay rules still apply. The destructive-warning sound now
uses the same Web Audio buffer path as all other interface sounds; it is
no longer forced through a separate HTMLAudio element. Permanent record
deletion, Life Area deletion and workspace reset open non-blocking
in-app confirmation dialogs, and the warning plays when the prompt
opens. Backup restore and Archive are excluded. The warning asset URL is
versioned (`?v=1.13.2`) and the service worker stores sounds on demand
in its separate `sounds-v3` cache. Rotating this cache and versioning
the URL prevents a stale response under the same filename from masking a
replacement asset. Sounds are downloaded only when the device-local
interface-sound preference is enabled, and audio requests never delay or
fail the essential application-shell install. The deletion warning mix
level is set to 0.62 and remains controlled by the master volume slider.
Audio load/play failures are logged to the browser console; a failed
deletion warning does not silently substitute a generic click.

The existing reminder alarm remains independent: its `alarmSound`
workspace setting, repeating tone and `alarmAudioContext` are not
controlled by the interface-sound preference. Turning interface sounds
off must never silence reminders.

**Asset rights note:** the supplied `persona3_style_SFX.zip` identifies
its contents as "Persona 3 Reload SFX" and its `pack.json` contains no
license field; no license document was included. The archive was
inspected and auditioned, but none of its game-derived files are
included in this deployable release because GitHub Pages serves bundled
assets publicly. If the user obtains permission or a suitable
redistribution license, those sounds can be added later through the
existing registry. The seven separately uploaded COMSE files were
supplied by the user; their independent license status was not
established and should also be checked before public redistribution.

## 5. Workspace data model

### 5.1 Top-level workspace

`Model.fresh()` creates a version-1 workspace. Its main properties are:

-   `version`: currently `1`.
-   `areas`: canonical life-area records.
-   `items`: canonical records of all item types.
-   `settings`: UI preferences and attention/reminder preferences,
    including `areaListExpanded` for the whole sidebar life-area list,
    `areaOrder` for the canonical life-area order, `zoneOrder` for
    dashboard panel order, `sortOrders` for per-type sorting, and
    `itemAppearance` for per-type icon shape/color and
    completion-checkbox visibility.
-   `reviews`: retained review history.
-   `snoozes`: snoozed attention signals.
-   `reminderHistory`: reminder delivery/acknowledgement history.
-   `_sync`: optional cloud synchronization metadata added by the sync
    layer (including deletion tombstones and update timestamps).

The validator merges safe defaults into settings and areas. It strips
the legacy `pinned` area field during normalization. It validates IDs,
types, life-area links, record links, rich documents, reminders and
repeat rules. It also supplies backward-compatible ordering defaults for
older workspaces: when `areaOrder` is absent, the existing `areas` array
order is adopted; when `zoneOrder` is absent, the original dashboard
order is used. It removes invalid/duplicate order entries and appends
any newly created areas or known panels that are missing. Do not change
the workspace version or storage key without an explicit migration plan.

### 5.2 Life areas

Life areas are stored in `areas`, not separately in the navigation. Each
has an ID, name, emoji, description, status, review interval/timestamps
and created/updated timestamps. Status values in the current model are:

-   `on_track`
-   `needs_attention`
-   `intentionally_inactive`
-   `unknown`

Each life area stores its own `sections` visibility map on the canonical
area record. In v1.8.0, the Edit life area modal presents four
independent switches: **Goals, Projects, Tasks and Info Vault**. These
four sections default to enabled for new areas and for older workspace
records/backups that do not yet contain the field. Disabled sections
disappear from that area's overview and corresponding sidebar shortcuts;
existing records are never deleted. The former `events` visibility
property is retained by validation and saves for backward compatibility,
but the Events & milestones fifth pillar and its separate Other linked
items panel are no longer rendered. Legacy event and milestone records
remain in workspace data and backups, and can still be found through
search or existing record relationships. The four main pillars can still
collapse independently; their collapse state remains in
`settings.areaSectionExpanded`. The overview also allows changing area
status directly. The old Mark reviewed control and linked-record total
were removed from the visible overview, but underlying review metadata
and record relationships are retained. The pillar grid adapts to the
number of enabled sections.

The sidebar is generated from every canonical area. There is no active
pin/unpin mechanism. Individual life-area expansion preferences are
stored in `settings.expandedAreas`; the entire My Life Areas list has a
separate persisted `settings.areaListExpanded` preference (default
`true`). The Manage action sits beside the My Life Areas heading, and
the section can be collapsed without changing any area or item data.
Because this preference is stored in the workspace settings object, it
follows the existing workspace synchronization behavior across signed-in
devices. Manual ordering is available by dragging the grip in the
sidebar, Manage Life Areas list or dashboard Life Overview; focusing the
grip and pressing an arrow key moves the area as an accessible
alternative. The order is stored in `settings.areaOrder` and normalized
back into the canonical `areas` array, so all three views stay aligned.
It is included in the existing settings timestamp selection during cloud
merge, allowing the most recently synchronized area order to win across
devices.

### 5.3 Items and relationships

The workspace validator still recognizes these stored item type names:

`task`, `project`, `goal`, `responsibility`, `commitment`, `event`,
`recurring`, `interest`, `reference`, `milestone`, `inbox`.

New item creation in v1.8.0 offers only `task`, `project`, `goal`,
`reference` and `inbox`. The `event`, `recurring`, `interest` and
`milestone` types are hidden from the new-item type picker and no longer
have dedicated creation sections. Existing records of those types are
not deleted, rewritten or automatically converted; they remain valid in
workspace data and JSON backups. Legacy event and recurring records
continue to appear in their existing calendar/search contexts, while
interests and milestones remain searchable and can still be reached
through existing record relationships. When one of these legacy records
is edited, its current type remains available as a clearly marked legacy
choice so it can be preserved unless the user deliberately changes it.

`responsibility` and `commitment` are older legacy types. Their records
remain in storage and backups, but they are excluded from active
navigation/views. Do not delete any legacy records as a cleanup
operation.

Common item fields include `id`, `type`, `title`, `areaIds`,
`relatedIds`, `parentId` (optional hierarchy parent), `status`, `notes`,
`createdAt`, `updatedAt`, and optional `archived` or `flag` (the manual
Needs attention marker). Type-specific properties include dates,
priorities, outcomes, progress, recurrence, reminders, activity history
and rich documents.

-   `areaIds` links an item to one or more life areas.
-   `relatedIds` links records to other records for general association.
-   `parentId` optionally identifies one structural parent. As of
    v1.12.0, any Goal, Project, Task or Reference (displayed as Info
    Vault in the type menu) may be the parent or child of any other of
    those four types, including same-type nesting. It is separate from
    `relatedIds` and does not create another record copy.
-   Views derive context from these relationships; they should not
    create duplicate copies of records.

### 5.4 Record dates and recurrence --- v1.10.3

The canonical scheduling field is the optional `dates` array on an item.
Each entry has this shape:

``` js
{ id: 'date-entry-id', date: 'YYYY-MM-DD', time: 'HH:mm' | '', deadline: boolean }
```

-   `date` is a local calendar date. `time` is a local wall-clock time;
    an empty string means no specific time/all-day. No timezone is
    embedded in the record because the existing app treats user-entered
    date/time values as local device time.
-   `deadline` flags that particular date entry for deadline attention.
    A target date, review date or ordinary scheduled date is not
    automatically a deadline. A timed deadline becomes overdue after its
    selected local time; a date-only deadline is treated as end-of-day
    for overdue/attention calculations.
-   One record may have any number of date entries. Date entries are not
    separate records and never receive independent status, title,
    description or relationships.
-   Exact duplicate `(date, time)` pairs on the same item are merged. If
    any duplicate was marked `deadline: true`, the merged entry remains
    a deadline. A different time on the same day is a distinct
    occurrence.
-   The item editor exposes all date entries from one Dates property
    popover. Date and time are selected together in this interface.
    Desktop uses a five-minute dropdown with a no-specific-time option;
    narrow/mobile layouts retain the native time input with a
    five-minute step. Existing non-five-minute times are preserved as a
    legacy choice rather than silently rounded.
-   Calendar, Agenda, Upcoming, Today projections and Live Clock use the
    date-entry list. A record appears once for each distinct date/time
    entry. Completing/closing the one record removes all its date
    projections from active views; no record copies are created.
-   Legacy `due`, `dueTime`, `scheduled`, `nextDate` and `time` fields
    are read by `Model.normalizeItemDates()` and migrated in memory to
    `dates` when an older workspace is validated. The first deadline and
    first ordinary date are mirrored back to the legacy fields by
    `Model.syncLegacyDateFields()` for older consumers. These mirrors
    are compatibility fields only; new UI and calendar logic must use
    `dates`.
-   Legacy due dates on Tasks, Projects and Milestones migrate as
    deadlines. Goal target dates, Reference review dates, event dates
    and recurring next occurrences migrate as non-deadline dates.
    Existing date/time values are not rounded or discarded. The
    migration is lazy/additive and keeps workspace schema version 1;
    there is no SQL/table migration.

Repeat-enabled Tasks, Projects, Goals and Info Vault References still
keep one canonical record each. The optional `repeat` object supports
frequencies `daily`, `weekly`, `monthly`, `custom`, units `day`, `week`,
`month`, and an interval from 1 to 365. It now stores `anchor: 'date'`
plus `dateId`, identifying the one date entry that advances on
completion, and optional `anchorDay` for monthly date handling. Other
date entries remain attached to the same record. Completing a repeating
occurrence appends the completed date to `history`, advances only the
selected entry, and preserves the existing status restoration behavior.
A date entry must exist before a repeat rule can be saved. Legacy
`repeat.anchor` values (`due` / `scheduled`) are mapped to a date entry
during validation.

The separate Recurring activities type is no longer offered for new
records; legacy `recurring` records are preserved and normalized from
`nextDate` / `time` into date entries when they use calendar recurrence.

### 5.5 Rich documents

Records may contain `document: { schemaVersion: 1, content: ... }`. The
content is a normalized document tree. The adapter supports paragraphs,
headings (levels 1--3), bullet/ordered/check lists, blockquotes, inline
text and hard breaks; bold, italic, underline, strike, code, highlight
and safe links; horizontal rules; rectangular tables; plain-text code
blocks; and nested expandable `toggle` blocks. Toggle nodes store a
bounded title and open state in attrs and recursively normalized block
content. The normalizer limits nesting depth and total node budget.
Legacy plain-text `notes` are retained. The editing surface uses native
browser `contenteditable`; Tiptap/ProseMirror packages are not
installed.

The slash-command menu is driven by `documentBlockRegistry` and
`registerDocumentBlock()` so future block types can add a definition and
factory without duplicating menu rendering. Find-and-replace searches
formatted text runs, toggle headings and code-block text; replace-all
preserves existing inline marks. A match spanning separate differently
formatted text runs is not currently treated as one continuous match.
RTL/LTR direction is preserved on list nodes as well as
paragraphs/headings.

Image attachments and embedded media are not implemented. Do not assume
they exist because the stored format is inspired by ProseMirror/Tiptap
concepts.

### 5.6 Unified list creation, filters and completion (v1.8.0)

The global Tasks, Projects, Goals and Info Vault pages use the same
inline quick-add bar beneath the page heading. The redundant top-right
create buttons were removed from these four pages. Their life-area
subsection pages use the same quick-add pattern. Quick-add submissions
still create canonical records through `Model.make()` and the existing
local-first `change()` / `persist()` path.

The four sections share a consistent filter-tab presentation: - Tasks,
Projects and Goals expose **All**, **Active**, **Today**, **Upcoming**,
**Overdue** and **Completed** filters. Task date filters use
scheduled/due dates; project and goal date filters use their due/target
date. - Info Vault exposes **All references**, **Active** and
**Completed**. References do not have task-style scheduling filters. -
The task-only Inbox, Waiting, Someday and Recurring activities tabs were
removed. The separate global Inbox page remains. Repeat settings are now
available across Tasks, Projects, Goals and References as described in
section 4.7.

Tasks, Projects, Goals and References now display a completion checkbox
followed by the corresponding record-type icon. Tasks retain their
existing `done` status. Projects and Goals use their existing
`completed` status and save their prior status in optional
`completionPreviousStatus` metadata so reopening restores the earlier
planned/active/paused state. References now accept `completed` alongside
their existing `open` and `archived` statuses; reopening a completed
reference returns it to `open`. Workspace schema version remains 1, and
older reference records continue to validate.

The item-type property chip now opens a direct list of type choices
instead of a second nested native select, removing an unnecessary
interaction. Calendar's New task action creates a task with the selected
calendar date as Scheduled work. Existing legacy calendar-event records
are retained and continue to appear in the calendar.

### 5.7 Property controls, priority, repeat and links (v1.8.4)

The item editor's property strip is generated by the shared
`documentPropertyChips()` and `documentPropertyChip()` functions. It
uses content-sized controls for Item type, Status, Date, Priority,
Repeat, Reminder and Links across the main record types. On desktop, the
controls occupy one horizontal row and use 13px selected-value text,
10px muted descriptors, a 34px minimum control height and compact
content-driven widths; they no longer stretch into seven equally wide
columns. On narrow screens, the controls use a two-column layout to
preserve readable text and usable touch targets. Long values can
truncate within their own control without pushing neighboring controls
off-screen.

Item type, Status and Priority use direct choice lists inside their
property popovers. Status and Priority no longer contain a second nested
native select, removing the extra interaction that previously required
opening a property and then opening another dropdown. The Status popover
also contains the Needs attention toggle. It continues to update the
existing optional `flag` boolean used by `Model.attention()`; Needs
attention is not a new status enum value and does not change the
workspace schema.

The former More / Properties control has been removed. A dedicated Links
control edits the canonical `areaIds` life-area associations and
`relatedIds` record relationships. Project and Goal desired-outcome and
manual-progress fields remain available inline below the property strip,
so removing More does not discard those existing editing capabilities.
Legacy `recurring` records retain their recurrence-model settings inside
their Repeat control.

Tasks, Projects, Goals and References share the existing `priority`
field and Low / Medium / High / None choices. The existing task repeat
editor and date-advancement engine are available to Projects, Goals and
References. These non-task records use `due` as their recurrence anchor;
References expose a Review date property for this purpose. Repeat rules
are validated by the existing workspace validator for all four supported
types. No new workspace fields are mandatory, no schema-version
migration is required, and older records without priority or repeat
settings remain valid.

The repeat controls continue to use the same local-first save path and
the existing cloud merge model. Completing a repeating record advances
its date and appends history on that record; it does not create a second
record. Reminder definitions remain attached to the record and continue
to resolve against the updated due date.

### 5.8 Calendar views and live clock (v1.9.0--v1.9.1)

The right sidebar's mini calendar is month-navigable using independent
previous/next controls. Its displayed month is held in UI state
(`miniCalMonth`); selecting a date sets the main calendar's selected day
and opens that date in Agenda. The main calendar's selected date remains
in `calDay`.

The sidebar live-clock section and its track use the dedicated
`live-clock-sidebar` CSS class, rather than the generic `sidebar` class
used by the main navigation. The latter is intentionally hidden by the
mobile navigation breakpoint; sharing that class accidentally hid the
live clock inside the right panel on phones. The timeline's semantic
`data-live-kind="sidebar"` identifier is unchanged, so periodic refresh
continues to regenerate the sidebar variant correctly. The main Calendar
toolbar offers Month, Week, Agenda and Today. Today selects the live
view rather than re-rendering the current month. In live view, the same
timeline component used in the right sidebar displays a twelve-hour
window: six hours before and six hours after the current local system
time. The NOW line is fixed at the vertical midpoint. Hour markers and
timed calendar entries move relative to it, giving the impression that
the clock advances behind a stationary current-time handle.

Only entries with a valid explicit `HH:MM` time are placed on the live
timeline. Date-only entries are not assigned a fabricated time; they
remain available in Month, Week, Agenda and the existing Next on your
calendar list. Entries crossing midnight are supported because their
full local date and time are converted to timestamps before the
twelve-hour range is applied. Clicking a timeline entry opens the
existing record editor.

The live timeline is a presentation layer and does not create, modify or
complete records. It reads `Model.calendar(db)`. In browser/PWA mode,
the existing `ReminderEngine` and `browserReminderTick()` remain
independent and continue to check reminder jobs every second whether or
not either live timeline is visible; the legacy desktop mode retains its
separate existing alarm path. The timeline displays a bell indicator on
records that have reminder definitions, but it does not dispatch
reminders itself. No workspace schema, local-storage key, Arianet table,
merge behavior or reminder-delivery logic changes in v1.9.0.

### 5.9 Record-editor save hotfix --- v1.10.4

The v1.10.3 unified-date editor exposed JavaScript declaration errors in
both `formRecord()` and `saveRecordDraft()`. Each function declared its
working record draft with `const` but later reassigned that variable
after calling `Model.syncLegacyDateFields()`. Calls to `formRecord()`
therefore threw `TypeError: Assignment to constant variable.`; after
correcting that first site, the same error then occurred inside
`saveRecordDraft()` before persistence.

This affected more than final submission:
`refreshDocumentPropertyChips()` calls `formRecord()` while reflecting
edits, the debounced autosave calls it before persistence, and
`flushDocumentSave()` calls it before Save & close, the close button,
Escape and PWA update preparation. The exception prevented the date chip
from refreshing, left the footer at "Unsaved changes...", blocked editor
closure, and prevented the edited workspace from reaching local
persistence and the subsequent cloud-sync queue.

The fix changes only the two reassigned draft variables to `let`; the
`FormData` reference and other immutable local bindings remain `const`.
This allows the existing legacy-field synchronization assignments to
complete in both functions. When a Task's default date is removed,
`Model.syncLegacyDateFields()` now removes the compatibility `due`,
`dueTime` and `scheduled` fields and saves `dates: []`. The validator
preserves that explicitly empty array, so it does not recreate the
default date on reload. New Tasks still receive today's default
scheduled date through `Model.make()` as before.

No workspace schema/version, storage key, Arianet table, RLS policy,
cloud merge logic, reminder behavior or runtime dependency changes.
Successful local saves continue to queue cloud synchronization through
the existing path; the existing behavior that pauses cloud sync while
the editor is open is unchanged.

### 5.10 Hierarchical records and nested subtasks --- v1.11.0

The workspace now supports optional parent-child relationships on
canonical records through the additive `parentId` field. Workspace
schema version remains 1; `parentId` is optional, so existing standalone
records and older backups remain valid.

Supported parent-child combinations are deliberately constrained:

-   A Goal may contain Projects.
-   A Project may contain Tasks.
-   A Task may contain Tasks as subtasks, at any nesting depth.
-   Goals, Projects and Tasks may remain standalone; parent
    relationships are never mandatory.

`parentId` is the structural hierarchy relationship. It is not a
replacement for `relatedIds`, which continues to represent general
record links. Every child remains one canonical record in `db.items`;
views render the same record in its hierarchy and in relevant
global/life-area contexts.

The record detail experience exposes the next hierarchy level: Goal
details list Projects, Project details list Tasks, and Task details list
Subtasks. Contextual Add actions create the correct child type and set
`parentId`. The global Tasks page and life-area task sections render
nested task trees. In v1.11.0, task rows initially included inline
subtask creation; v1.11.1 moves that action into the Task editor and
adds collapsible task trees. Subtasks use the normal Task record model,
have independent completion checkboxes, and can themselves contain more
subtasks. There is no application-defined sibling-count or nesting-depth
cap; normal browser memory and rendering limits still apply.
Inline-created subtasks start with `dates: []` so they do not inherit
the normal new-Task default date; ordinary newly created Tasks retain
the existing today-date default.

The Model exposes indexed `children()` and breadth-first `descendants()`
traversal. The child index is cached per workspace object so rendering
and progress calculations do not repeatedly scan the entire workspace
for each nested row. `Model.contextual()` also follows parent-child
links, allowing descendants to appear in the parent item's life-area
context without copying life-area IDs onto every child.

Project progress was introduced in v1.11.0. In v1.11.1, the same
task-based calculation is also used for Goals and Tasks with subtasks.
The percentage is completed non-archived descendant Tasks divided by all
non-archived descendant Tasks, including nested subtasks, rounded to the
nearest whole percent. A Goal, Project or Task with no descendant Tasks
has no percentage rather than displaying 0%. Goal desired-outcome and
manual-progress inputs are removed from the editor and no longer drive
progress; any legacy `outcome` or `progress` values already stored on
Goal records are retained in the data but are not displayed or used by
the automatic calculation.

`Model.normalizeItemHierarchy()` validates parent types and references,
removes invalid/self/cyclic parent links without discarding records, and
recognizes an unambiguous legacy Task → Project relationship when an
older Task's `relatedIds` points to exactly one Project. That
relationship is promoted to `parentId` while the original `relatedIds`
value is retained for compatibility. Ambiguous links to multiple
Projects remain ordinary related-record links rather than being guessed
into a parent.

Deleting a parent record does not cascade-delete its children. Direct
children are promoted to the grandparent when that relationship is
valid; otherwise they become standalone records. Deeper descendants
remain attached to their immediate parent. This preserves existing work
until the planned Undo deletion batch introduces recoverable deletion.
Completing a parent Task does not automatically complete or reopen its
subtasks; every task's completion state is independent.

The new field is part of the existing workspace JSON and therefore
travels through the existing local-first save, export/restore and
Arianet record merge. No Arianet table, RLS policy, SQL function, Web
Push dispatcher, workspace schema-version migration or new runtime
dependency is required.

### 5.11 Collapsible subtasks and unified automatic progress --- v1.11.1

Task-tree presentation and progress were refined without changing the
`parentId` hierarchy or workspace schema:

-   A Task row displays a small disclosure control only when it has
    visible Task children. The control is also rendered on nested
    subtasks that themselves have children. Collapsing a node hides its
    entire descendant subtree; expanding it restores the subtree while
    retaining any nested nodes' own collapsed state during the current
    page session. Tasks without children have no disclosure control.
-   The disclosure state is held in an in-memory UI `Set`; it is not
    workspace data, does not synchronize between devices and resets to
    expanded after a full page reload.
-   The always-visible `+ Add subtask` action has been removed from
    task-list rows and hierarchy detail lists. The Task editor now
    contains a Subtasks section and an Add subtask action. The composer
    is hidden until requested, then accepts a title and creates a normal
    child Task. It remains open and clears after a successful addition
    for repeated entry; Enter submits, while Escape and Cancel hide it
    and clear an unfinished title. Save & close and other flush-based
    close/navigation paths refuse to discard a non-empty unfinished
    subtask draft and focus the composer instead. The composer is a
    non-nested control group inside the existing record-editor form, so
    it does not create an invalid nested HTML form or interfere with
    Save & close.
-   Goal editor and Goal detail views no longer display the legacy
    Desired outcome or Manual progress fields. The values are not
    deleted from existing records: `outcome` and `progress` remain in
    stored workspace data and JSON backups for compatibility, but are
    ignored by the current Goal UI and progress calculation.
-   Automatic progress is shared by Goals, Projects and Tasks with
    subtasks. It counts every active, non-archived descendant Task
    (including nested subtasks), and calculates
    `completed / total × 100`. Progress is shown in applicable list
    rows, record detail views and the editor. Goal and Project
    editors/details show "No tasks yet" when no descendant Tasks exist;
    a Task shows no progress block until it has descendants.
-   Adding a subtask updates the open editor's direct-subtask count and
    automatic progress immediately. The normal local-first persistence
    path stores the new child record; its `dates` array is empty so a
    subtask does not receive the default date assigned to a newly
    created standalone Task. The UI computes a bottom-up descendant-task
    progress index once per workspace snapshot and caches it by the
    current workspace object, avoiding repeated full descendant scans
    for each rendered Task/Project/Goal row.

No new workspace fields, local-storage keys, schema migration, Arianet
backend change, Web Push change or runtime dependency is introduced.

### 5.12 Universal item creation and flexible mixed-type hierarchy --- v1.12.0

The v1.11.0/v1.11.1 hierarchy was initially constrained to Goal →
Project → Task → nested Task. v1.12.0 removes that type restriction
while retaining the same optional `parentId` field and canonical
`db.items` records:

-   The four hierarchy types are exactly `goal`, `project`, `task` and
    `reference` (Info Vault). Any of these four may contain any other,
    including Goal → Goal, Project → Project, Goal → Task, Task →
    Reference and Reference → Task. A record still has at most one
    structural parent; `relatedIds` remains the separate
    many-to-many/general association mechanism.
-   Inbox and legacy item types are not offered in the universal
    hierarchy picker and cannot be used as structural parents/children.
    Their existing records and backup compatibility remain unchanged.
    Changing a hierarchical record to a non-hierarchical type warns
    before the existing parent/children are detached.
-   `Model.hierarchyTypes` is the authoritative list.
    `Model.canParent(parentType, childType)` accepts a relationship only
    when both types are in that list. `Model.normalizeItemHierarchy()`
    continues to remove missing, self, unsupported and cyclic parent
    links without deleting records. The legacy Task → unambiguous
    single-Project `relatedIds` promotion remains in place.
-   One universal Add item control accepts a title, then opens a
    contextual menu for Goal, Project, Task or Reference (displayed as
    Info Vault in the type menu). Selecting a type creates the canonical
    record immediately through `Model.make()` and the existing
    local-first `change()` / `persist()` path. The menu opens from the
    Add item button or Enter, closes from Escape/outside click, and
    returns focus to the title input after successful creation.
-   The same control is rendered on Life Area overview pages, Life Area
    Goals/Projects/Tasks/Info Vault subsection pages, global
    Goals/Projects/Tasks/Info Vault pages, individual item hierarchy
    pages, and the record editor. The previous single-type top-right Add
    action on a Life Area overview is replaced by the universal bar.
-   An addition from a Life Area receives that area's `areaIds`. An
    addition from an individual item receives its `parentId` and
    inherits the parent's life-area associations from the parent and its
    ancestors. Existing parent-child relationships are not duplicated
    into `relatedIds`.
-   Item detail pages show mixed-type direct children and their nested
    descendants. Type-specific global and Life Area sections show roots
    of their own type with any descendant item types beneath them. The
    same canonical record can therefore appear in more than one
    contextual view without creating copies.
-   Collapse/expand controls are shown for any hierarchy item with
    visible child items, not only Tasks. Each control hides/restores the
    full descendant subtree. Collapse state remains temporary in-memory
    UI state and resets after a full reload.
-   The existing bottom-up progress index continues to count all active,
    non-archived descendant Tasks through mixed-type branches. Goals and
    Projects show task-based progress; Tasks show it when they have
    descendant Tasks. References do not display a progress percentage. A
    Task created directly under another Task receives `dates: []`,
    preserving the old subtask no-default-date behavior; Tasks created
    in other contexts retain the normal today-date default.
-   The universal Add control inside the record editor is a `div`-based
    control group, not a nested HTML form. The quick-add title input has
    no duplicate `name=title`, and its input events do not mark the
    parent document dirty. If the editor's Add item field contains an
    unfinished title, close/save/navigation is blocked with a prompt to
    choose an item type or clear the field, preventing silent loss.

Workspace schema remains version 1. The existing local-first
persistence, JSON export/restore, cloud record merge and Arianet sync
path carry `parentId` unchanged. No Arianet table, RLS policy, SQL
function, Web Push dispatcher, reminder format, storage key, migration
or runtime dependency changed. `LIFE_APP_VERSION` and service-worker
`APP_VERSION` are both 1.12.0.

### 5.13 Safe deletion, Undo and unified sorting --- v1.13.0

**Current v1.22.1 behavior:** choosing Delete still performs permanent
record deletion after confirmation. Before the deletion mutation, Life
captures an in-memory snapshot containing the canonical record, its
original `db.items` index, and the previous `parentId` / `relatedIds`
values of every record whose direct parent or relationship link will be
changed. Direct children are promoted to the grandparent when the
relationship is valid, or become standalone; the deleted ID is removed
from other records' `relatedIds`; deeper descendants remain attached to
their direct parents. No cascade deletion is introduced. This is the
existing shipped behavior, not the planned Trash lifecycle.

After a successful local save, a toast exposes **Undo** for five
seconds. Multiple pending deletions are handled newest-first (LIFO),
with each snapshot retaining its own expiry. Undo reinserts the same
record ID at its original array position, restores its original parent
and related links, restores affected records' previous relationship
fields, and assigns fresh `updatedAt` timestamps. The normal
`cloudTrackLocalChange()` path removes the corresponding
`_sync.deletedItems` tombstone because the restored ID is present again;
the existing cloud queue then handles synchronization. The snapshot is
memory-only: reloading or closing the page loses pending Undo actions.
Workspace reset and backup restore explicitly discard pending snapshots.
Archive, life-area deletion and whole-workspace reset are not covered by
record Undo.

The `COMSE_02.before_deletion_negative_warning_popup.wav` warning is
played when the non-blocking in-app confirmation opens for permanent
record deletion, Life Area deletion and workspace reset. This avoids a
blocking native `window.confirm()` preventing the short audio from
loading or playing before the user clicks the confirmation button. The
warning is still governed by the device-local `LIFE_SOUND` enable switch
and master volume; it is not forced on when interface sounds are
disabled. Backup restore and Archive are not permanent deletions and do
not play this warning. In v1.13.2 the warning uses the shared Web Audio
buffer path, its asset URL is versioned and the service-worker sound
cache is `sounds-v3` so a stale same-filename cache entry cannot mask
the bundled file.

**Universal sorting** uses one shared comparator and one shared sort
control across global Tasks, Projects, Goals and Info Vault pages; each
corresponding section on a Life Area overview and subsection page; and
child lists on individual item detail pages. Available modes are
Original order, Recently updated, Least recently updated, Newest
created, Oldest created, Title A--Z, Title Z--A, Deadline
soonest/latest, Scheduled soonest/latest, Priority high→low / low→high,
Incomplete first and Completed first. Records without a matching
deadline/scheduled date remain after records that have one. Ties
preserve the source array order.

Per-type preferences are stored in optional `settings.sortOrders` for
`goal`, `project`, `task` and `reference`, defaulting to `updated_desc`.
`Model.validate()` sanitizes the allowed values and supplies defaults
for older workspace backups. Because sort preferences are part of
workspace settings, they use the existing settings timestamp and Arianet
sync path; no separate backend work is required. "Original order" means
the current canonical array order; manual drag-and-drop ordering of
individual records is not implemented.

Workspace schema remains version 1. No storage key, Arianet table, SQL
function, Cron, webhook, Edge Function, Web Push dispatcher, reminder
format or runtime dependency changed.

### 5.14 Item viewing, full-screen and per-type appearance --- v1.14.0

The record editor now has two explicit modes tracked in
`editorContext.mode`:

-   **View mode:** opening an existing record from a row or notification
    shows its title, read-only property summary, automatic progress
    (where applicable), hierarchy link and rendered structured-document
    content. The title and content surface carry the `enter-record-edit`
    action. A separate Edit button is always available. Embedded links
    inside the rendered document remain navigable and must not be
    intercepted as edit clicks.
-   **Edit mode:** new records start here; existing records enter it
    from the title/content surface or explicit Edit control. It reuses
    the established `documentPropertyChips()`, `formRecord()`,
    `RichDocument` toolbar/contenteditable, autosave debounce,
    `saveRecordDraft()` and `flushDocumentSave()` paths. Type changes
    and recurring-mode changes preserve the current edit mode. View mode
    must return early from save/flush guards rather than attempting to
    read absent form controls.
-   **Full screen:** `toggle-document-fullscreen` applies
    `document-fullscreen` to the existing native dialog, expanding it to
    the viewport without introducing the browser Fullscreen API or
    another editor instance. The context retains its full-screen state
    when switching view/edit within the open session. Escape exits
    full-screen first and leaves the dialog open; the normal dialog
    cancel/close behavior remains responsible for saving an edit draft
    and closing.

Per-type item appearance is a workspace setting, not a device-local
theme setting. `Model.fresh()` supplies defaults and `Model.validate()`
normalizes optional `settings.itemAppearance` for each
`Model.itemAppearanceTypes` entry. Each config contains:

``` js
{ icon: 'task', color: '', showCheckbox: true }
```

`icon` must be one of `Model.itemIconNames`; `color` is an empty string
(inherit the surrounding theme color) or a validated six-digit hex
color; `showCheckbox` is boolean and defaults according to
`Model.completableTypes`. The built-in SVG path map in `index.html`
supplies the icon choices; do not introduce an external icon library or
runtime dependency. `itemIcon(type)` is the shared renderer for record
rows, the editor identity line, global item navigation, life-area
subsection navigation/pillars, quick-add type choices, empty states and
item-type selection controls.

The Settings → Item appearance panel allows the user to select an icon
shape, switch between theme color and a custom color, show/hide the
completion checkbox for completable types, and reset one type to its
default. Settings are persisted through the ordinary workspace
`change()` / `persist()` path and therefore participate in existing JSON
backup and Arianet settings synchronization. Old schema-v1 backups
without `itemAppearance` receive safe defaults; workspace schema remains
version 1.

Checkbox visibility is presentation only. For completable types, when
`showCheckbox` is false the list row renders a distinct text
Complete/Reopen action in place of the checkbox; the view-mode editor
also exposes Mark complete/Reopen. Completion continues to use the
existing status model, completion timestamps, repeat behavior, sound and
progress recalculation. Never remove the completion state or action when
hiding a checkbox. Inbox/Recurring/Interest are not completion-checkbox
types, although their default type icons remain customizable. Retired
Responsibility and Commitment records also receive icon settings so
existing legacy records can retain customized appearance.

At the original v1.14.0 release, no per-record icon override was
implemented; that release exposed only per-type defaults. This
limitation was corrected by the v1.14.1 redesign documented in §4.15. No
workspace schema-version bump, new storage key, Arianet backend/Web Push
change, reminder behavior change or runtime dependency was introduced in
v1.14.0.

### 5.15 Contextual per-record icon customization --- v1.14.1

v1.14.1 redesigns the v1.14.0 item appearance experience to match the
intended interaction: customize the icon on the item itself, rather than
navigating to Settings for each individual record.

**System-wide defaults** remain in Settings → Default item appearance
for exactly five categories:

-   Task (`task`)
-   Project (`project`)
-   Goal (`goal`)
-   Reference (`reference`)
-   Item box (`inbox`)

Each default can select one of the bundled SVG symbols, select
`No icon`, use the theme color or a custom six-digit hex color, and
reset to the built-in default. Completable types retain the existing
optional `showCheckbox` preference and the distinct Complete/Reopen
action when hidden. The Inbox/Item box category has no completion
checkbox.

**Per-record overrides** live on the canonical record as an optional
object:

``` js
{
  iconAppearance: {
    icon: 'heart',       // optional member of Model.itemIconNames
    color: '#e53935',    // optional #RRGGBB override
    hidden: false        // true explicitly suppresses the type icon
  }
}
```

Only the properties actually overridden are stored. Selecting **Use type
default** removes `iconAppearance` entirely. Selecting **Remove icon**
sets `hidden: true`, which is distinct from having no override: a record
can explicitly hide a type icon even while its type default remains
visible. Choosing a new symbol clears the hidden flag. Choosing **Type
default** in the color palette removes only the per-record color
override and inherits the current type-level color.

The icon control appears beside the title in both view and edit modes.
If the record has no visible icon (because the user removed it or its
type default is `No icon`), the title row does not reserve an empty icon
column; a compact **Add icon** control appears in the context kicker to
reopen the picker. The picker provides live search across all 65 symbols
in the existing `icons` SVG path map, a preset palette, a native
custom-color input, Remove icon, Use type default and Done. It closes on
outside click or Escape; Escape closes the picker before exiting
full-screen mode.

`itemIcon(type, record)` resolves the system default first and then
applies a record override. `row(record)` omits the `.rowicon` wrapper
entirely when the resolved icon is hidden, preventing empty horizontal
space. Editor identity uses the same resolver. Navigation, quick-add
type choices, life-area section headings and other type-only contexts
continue to use system defaults because they do not represent one
specific record.

`Model.validate()` sanitizes `iconAppearance` on every record: icon
names must be in `itemIconNames`; colors must match `#RRGGBB`; only
`hidden: true` is retained. Invalid/empty overrides are removed. A
change to an existing record icon updates that record's `updatedAt`
timestamp and goes through the normal local persistence/cloud queue so
the existing timestamp-based merge can carry it to Arianet.
`settings.itemAppearance` is normalized for the five active settings
categories only. Old v1.14.0 settings may contain retired/legacy
categories; the validator drops those category preferences while
preserving all legacy records themselves. Workspace schema remains
version 1. The optional per-record property naturally travels with the
record through local save, JSON export/restore and the existing Arianet
record merge; record icon edits also refresh `updatedAt` so
timestamp-based cloud conflict ordering can detect them. No backend
schema or cloud function change is needed.

No new runtime dependency, icon package, external asset, storage key,
Arianet backend change, reminder/Web Push change or sound-cache change
was introduced. The application and service-worker versions are both
1.14.1.

**Verification scope:** syntax and CSS checks; Model validation of
valid/invalid record overrides; older v1.14.0 workspace normalization;
type-default versus record-override precedence; icon removal with no
empty row wrapper; editor picker
open/search/selection/color/remove/reset/outside-click/Escape behavior;
save/reopen persistence; and responsive layout. Live Arianet
synchronization and physical PC/phone verification remain outstanding.

## 6. Local persistence, backups and offline operation

### 6.1 Browser storage

In normal browser/PWA mode, `Model.load()` and `Model.save()` use
`localStorage`.

-   At the site root the workspace key is `life.workspace.v1`.
-   Under a GitHub Pages project subpath, the key is path-scoped as
    `life.workspace.v1@<base-path>`.

This path scoping keeps two installations at different paths from
sharing the same browser workspace. Browser local storage is device- and
browser-specific; without cloud sync, PC and phone have separate
workspaces.

The Settings & backup page provides JSON export and restore, Arianet
cloud configuration, and the consolidated Reminders & alerts section
(notification settings, optional legacy background-agent controls,
scheduled reminders and alert history). The top-bar bell and reminder
shortcut in the record editor navigate to this section. There is no
longer a separate Reminders & alerts destination in the sidebar. Export
a backup before releases that touch storage, data validation, cloud
synchronization, relationships or imports. A restore replaces the
current local workspace after confirmation; it is not a merge tool.

### 6.2 Legacy desktop compatibility

`Model.load()` and `Model.save()` have a conditional branch when
`globalThis.LIFE_DESKTOP_TOKEN` exists, using a local `/api/state`
service. Reminder code also has conditional Windows desktop branches.
However, the supplied v1.6.1 GitHub Pages repository ZIP does **not**
contain the old Python service, Windows launchers, scheduled-task
installer or background agent. Treat these branches as legacy
compatibility hooks, not as a complete supported desktop package. Do not
tell the user that the current PWA repository contains or installs the
Windows background agent.

### 6.3 Service worker

`service-worker.js` caches the application shell and icons separately
from optional sound assets. It does not cache workspace JSON or cloud
data. It derives its base path and cache namespace from the registration
scope so root and project-subpath deployments remain isolated. It
handles the waiting-worker `SKIP_WAITING` message and notification
clicks. In v1.13.2, sound files are stored on demand in the independent
`sounds-v3` cache; increment this cache namespace and version
same-filename asset URLs whenever a bundled sound is replaced, so older
cached audio cannot persist across releases. All interface sounds,
including the deletion warning, use the Web Audio buffer pipeline when
supported; HTMLAudio is only a fallback.

The HTML registers the worker, checks for updates on launch and when the
page becomes visible, and shows a **Life update available** prompt.
Selecting Update now invokes the save-preparation hook before activating
the waiting worker and reloading.

Offline use depends on the cached app shell and browser local storage.
Cloud synchronization naturally waits until a connection is available.

## 7. Arianet cloud synchronization --- v1.6.1

Cloud sync is optional. The application saves locally first, then
synchronizes the workspace to one private Arianet row for the
authenticated user. The user has tested PC-to-phone and phone-to-PC
synchronization and reported that updates appeared within a few seconds
in their tests.

### 7.1 Arianet project configuration

The v1.6.1 source uses this project endpoint:

`https://lx89h5ykd4573km1d21w.baas.arianet.app`

The app calls Arianet's Auth and REST endpoints directly. It does not
import an SDK, install npm packages or use a CDN.

Browser setup:

1.  In Arianet, create/enable an Auth user with email and password.
2.  In Life → Settings & backup → Cloud synchronization, save the
    Arianet **Publishable Key** (`baas_pub_…`) or **Anon Key**.
3.  After saving the key, the email/password form becomes visible.
4.  Sign in with the Auth user and allow the first sync to finish.
5.  Repeat key setup and sign-in on each device, using the same Arianet
    user.

The app does not provide an in-app sign-up flow; the Auth user is
created in Arianet first. The password is sent to Auth over HTTPS and is
not stored by the application. The session tokens are stored in that
browser's local storage.

**Never use or commit an Arianet Service Key or Secret Key in browser
code.** The Publishable/Anon key is intended for client-side use; Row
Level Security is the protection boundary.

### 7.2 Database table and RLS

The expected table is `public.life_workspaces` with these columns,
matching the user's Arianet table setup:

  -----------------------------------------------------------------------
  Column                  Type                    Configuration
  ----------------------- ----------------------- -----------------------
  `id`                    `bigint`                Identity, primary key

  `created_at`            `timestamptz`           `now()`, not null

  `user_id`               `uuid`                  `auth.uid()`, not null,
                                                  unique, FK to
                                                  `auth.users.id`, delete
                                                  cascade

  `workspace_data`        `jsonb`                 `'{}'::jsonb`, not null

  `updated_at`            `timestamptz`           `now()`, not null
  -----------------------------------------------------------------------

RLS is enabled. The intended policy is for authenticated users to manage
only their own row:

``` sql
create policy "life_workspaces: users manage own rows"
on public.life_workspaces
for all
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
```

The app queries the row by the signed-in user's `user_id`, inserts with
`on_conflict=user_id`, and updates the row's `workspace_data` and
`updated_at`. If the actual Arianet schema or policy is changed, update
this guide and test the client permissions before deploying.

### 7.3 Local cloud settings

The app stores per-browser configuration/session/sync state in local
storage using these keys:

-   `life.cloud.config.v1`
-   `life.cloud.session.v1`
-   `life.cloud.sync.v1@` + the workspace storage key

The publishable/anon key and auth session are local to each browser
profile. Configure each device separately. The sync state tracks the
user ID, last successful sync time, last local change time and last
remote row timestamp.

### 7.4 Sync triggers and timing

Current source behavior:

-   On application startup after key/session configuration.
-   About 1.4 seconds after a local workspace save (debounced queue).
-   On browser `online` event.
-   When the page returns to the foreground.
-   Every 30 seconds while the document is visible.
-   On manual **Sync now**.

The code does **not** subscribe to Arianet Realtime/WebSockets. The
observed quick synchronization is user-reported, but the source's
periodic cross-device check is 30 seconds; do not promise a strict
few-second or real-time maximum without verifying the current code and
live behavior.

### 7.5 Merge and conflict behavior

The current sync implementation:

-   Validates both local and remote workspaces before merging.
-   Uses record IDs to combine areas and items.
-   For the same record ID, generally keeps the copy with the newest
    `updatedAt`/`createdAt` timestamp.
-   Records deletion tombstones in `_sync.deletedItems` and
    `_sync.deletedAreas` so deletions can propagate.
-   Selects settings using their sync timestamps. `settings.areaOrder`
    and `settings.zoneOrder` are therefore synchronized with the
    existing settings last-write-wins rule; `Model.validate()` applies
    the selected area order to the merged canonical area array.
-   Merges review history by record ID (or serialized value), and
    combines snoozes and reminder history.
-   Uses a conditional update filtered by the row's previous
    `updated_at` to reduce overwriting a concurrent remote update; it
    retries a bounded number of times.
-   On first sync, distinguishes an untouched fresh workspace from a
    populated one to avoid blindly replacing populated local data with a
    blank cloud row (and vice versa).

This is a pragmatic personal-workspace merge, not a full CRDT or
collaborative-editing system. If the same record is edited on both
devices before sync, the latest record timestamp wins. There is no
per-field conflict UI or revision history. Keep that limitation in mind
when changing merge logic.

### 7.6 Failure handling and inactivity

Local saves continue if Arianet is unreachable. The sync status changes
to a paused/error state and later startup, foreground, online, periodic
or manual triggers can retry. The current v1.6.1 code does not implement
a dedicated `Retry-After` handler for Arianet's project-wake `503`
response, nor an independent scheduled heartbeat when Life is closed.

The user-provided free-plan details state that Arianet may automatically
pause an inactive project after seven days. The browser's periodic sync
requests occur only while Life is open and visible; they cannot
guarantee activity while both devices are closed. Do not claim this
prevents suspension. If improving this, first verify Arianet's current
inactivity/wake documentation and consider a simple retry that respects
`Retry-After`; avoid artificial requests unless the provider confirms
they count as activity and permit them.

### 7.7 Storage and future attachments

Arianet Storage is **not integrated** in v1.6.1. There is no image/PDF
upload, attachment picker, bucket policy, file reference model or upload
progress UI yet.

The user-provided free-plan figures at the time of setup included 30 MB
database, 50 MB Storage and 10 MB maximum per file. These are plan
details supplied by the user, not enforced constants in the application;
re-check the Arianet dashboard before designing uploads. A future design
should store the actual file in a private object-storage bucket and save
only its path/metadata in `workspace_data`. Keep file storage behind a
small adapter so another provider can replace it later without
redesigning tasks/projects. Do not add attachments until explicitly
requested.

## 8. Reminders, alarms and notifications

Reminder definitions are attached to records and remain separate from
scheduling dates. Supported reminder targets include:

-   A specific custom date/time.
-   Before a selected date entry. The reminder keeps a server-compatible
    `anchor` of `due` (deadline) or `scheduled` (ordinary date) and an
    additive `dateId` that identifies the exact date entry for the
    browser scheduler.
-   Before the next occurrence of a calendar-based recurring activity.

`ReminderEngine.jobs()` resolves `dateId` to the exact date/time entry.
A date-only entry uses 09:00 local time for offset-based reminder
delivery. The reminder's offset, history, browser alarm, notification
settings and Web Push registration remain independent of the item's date
list. In browser/PWA mode:

-   `browserReminderTick()` checks approximately once per second while
    the page is running.
-   Due reminders are recorded in `reminderHistory` with a pending alarm
    state.
-   A modal alarm dialog displays due reminders and requires the user to
    press OK to acknowledge them.
-   A Web Audio tone repeats while the alarm remains active and sound is
    enabled; audio may require a user gesture to unlock browser
    playback.
-   If system-notification permission is granted and the page is hidden
    while still running, the app may also show a service-worker/browser
    system notification.
-   Clicking a service-worker notification can focus/open Life and route
    to the associated item.

**Closed-browser delivery:** the page-based scheduler still stops when
Life/browser is closed, but v1.10.0 adds an optional server-side Web
Push path. When a device has been registered in Settings & backup →
Reminders & alerts → Web Push, Arianet's five-minute SQL Cron calculates
due reminders, queues one delivery per registered device, and inserts an
outbox batch. A Database Webhook invokes the `life-push-dispatch`
Function, which sends encrypted Web Push using the VAPID key pair. The
service worker handles the `push` event and displays the system
notification without an open Life page. The existing browser alarm
remains unchanged and continues to work while Life is open.

Web Push is best-effort, not an always-on alarm guarantee: the device
must be online, the browser/OS must support push, site notifications
must be allowed, the subscription must remain valid, and Focus / Do Not
Disturb or power-management settings can suppress or delay alerts. The
five-minute Cron interval also means server-side dispatch is not
second-accurate. Register every PC/phone/browser installation
separately. On iPhone/iPad, Web Push may require Life to be installed to
the Home Screen and a compatible OS/browser version.

### 8.1 Server-side Web Push integration --- v1.10.0

The Web Push path is additive and does not change `workspace_data`, its
schema version, or the existing browser alarm:

-   `public.life_push_subscriptions` stores one Push API endpoint and
    its `p256dh` / `auth` encryption keys per browser/PWA installation.
    RLS allows an authenticated user to manage only their own
    subscription rows. The browser uses the existing Arianet
    Publishable/Anon key and signed-in session; it never receives a
    Service Key.
-   `public.life_push_deliveries` stores one queued reminder delivery
    per subscription. `public.life_push_outbox` batches delivery IDs so
    one webhook invocation can process a batch.
-   `public.dispatch_due_life_reminders()` is called by the existing
    five-minute Arianet SQL Cron job. It reads the signed-in user's
    existing `life_workspaces.workspace_data`, applies the device's IANA
    timezone, and queues due reminders without modifying workspace data.
    As of v1.10.3, the deployed SQL function has not yet been updated to
    resolve `reminders[].dateId` against `items[].dates[]`. The app
    retains the old `due` / `scheduled` reminder anchor values and
    mirrors the first deadline and first ordinary date to legacy fields,
    so the existing dispatcher remains compatible for those first
    entries. Additional date-linked reminders are correctly handled by
    the browser ReminderEngine while Life is running, but closed-browser
    Web Push for multiple dates of the same anchor category requires a
    follow-up
    `CREATE OR REPLACE FUNCTION public.dispatch_due_life_reminders()`
    update. Do not claim multi-date closed-browser delivery until that
    SQL update has been applied and tested in Arianet.
-   The INSERT-only Database Webhook on `public.life_push_outbox` calls
    `life-push-dispatch`. The Function verifies Arianet's signed webhook
    request, reads the queued rows using the platform-provided
    server-side Arianet service-role environment, and sends Web Push
    with `npm:web-push`. `WEBHOOK_SECRET`, `VAPID_PRIVATE_KEY`, and
    `VAPID_SUBJECT` remain Function Secrets. `VAPID_PUBLIC_KEY` is
    intentionally public and is embedded in the PWA so browsers can
    create subscriptions.
-   In Life, Settings & backup → Reminders & alerts → Web Push registers
    the current browser using `serviceWorker.ready` and
    `PushManager.subscribe()`, then upserts the subscription through the
    existing authenticated Arianet REST client. Each device/browser must
    be registered separately. The user must be signed in to Arianet
    Cloud synchronization and have a synchronized `life_workspaces` row
    before registration.
-   `service-worker.js` handles the `push` event and shows a
    notification while no page is open. The existing `notificationclick`
    handler routes clicks back to Life and the associated item. The
    subscription is device-local and is not copied through workspace
    synchronization.

The VAPID public key is project-specific. If the VAPID key pair is
rotated, update the public key in `index.html` to match the new
server-side private key, then re-register devices. Never place the VAPID
private key, webhook secret, or service-role key in the repository.

Backend provisioning was completed manually in Arianet for this project:
the notification tables/dispatcher SQL, Function, secrets, INSERT
webhook and five-minute Cron job are present. A successful HTTP 200 from
the Function confirms webhook processing, not necessarily a device push;
a real delivery is verified only when a registered device receives a
notification and its `life_push_deliveries` row becomes `sent`.

The live clock is display-only. It does not replace or gate the existing
reminder scheduler: in browser/PWA mode, `browserReminderTick()`
continues to check `ReminderEngine.jobs()` every second; the legacy
desktop mode keeps its separate existing alarm path. The live timeline
may show a bell on records with reminder definitions, but actual alarm
delivery, acknowledgement, system notification behavior and reminder
history remain owned by the existing reminder subsystem.

## 9. PWA deployment and manual update workflow

The user intentionally uses one main GitHub repository and updates it
manually. Do not create separate test/production repositories unless
specifically requested.

For every code release:

1.  Download the **latest** main repository ZIP from GitHub and extract
    it. Do not start from an old downloaded ZIP.
2.  Keep a JSON export of the live workspace before changes that could
    affect data or sync.
3.  Replace only the exact files provided for the release, at their
    existing paths.
4.  Upload those files to the same repository and commit to the main
    branch.
5.  Wait for GitHub Pages to publish.
6.  Open Life on PC and phone. Use the in-app **Update now** prompt when
    it appears; otherwise reload/reopen the PWA after deployment.
7.  Confirm data remains present, and run the release-specific
    desktop/mobile checks.

Every application release package must also contain the updated
`README.md` and this same `docs/PROJECT_GUIDE.md`. Keep the complete
product roadmap in both documents, including completed batches, future
planned batches, dependencies and explicitly deferred ideas. Do not
treat roadmap entries as implementation authorization. Include the root
`AGENTS.md` permanent development rules in the handoff package; change
it only when permanent engineering rules change. Package only the
application files actually modified plus these required handoff
documents.

The repository/repository name has changed during the project. Do not
hardcode a historical GitHub URL or assume a repository name from old
notes. Use the user's current main repository and its current GitHub
Pages Settings URL.

For application-shell changes, keep these version markers aligned:

-   `globalThis.LIFE_APP_VERSION` in `index.html`.
-   `APP_VERSION` in `service-worker.js`.

The worker cache namespace includes its deployment scope and version.
Optional sound assets use a separate on-demand cache. When a bundled
sound is replaced under the same filename, bump `SOUND_CACHE_NAME` and
add/update a version query on the asset URL; otherwise an existing
service-worker or browser cache can keep returning the old audio. Keep
the referenced asset in the exact case-sensitive `sounds/` path and
include it in the deployment package. A documentation-only change does
not require an app version bump or service-worker cache change.

## 10. Testing and release checklist

There is no configured automated test suite or build pipeline in the
current repository. Do not claim a browser/device test has passed unless
it was actually run. Lightweight checks are still useful: extract each
inline script from `index.html` and run `node --check`; parse
`manifest.webmanifest` as JSON; inspect ZIP contents; and run focused
model/merge checks with synthetic data where feasible.

For every release, select the checks relevant to the changed code:

### Desktop and mobile

-   Open the deployed site in a desktop browser and on the phone.
-   Check the responsive layout, scrolling, sidebars and dialogs.
-   Scroll the sidebar well below the top, navigate to Settings and
    other sections, expand/collapse life areas, and confirm the sidebar
    remains at the same scroll position unless the user scrolls it.
-   Check the record-editor property strip on desktop (one content-sized
    row) and narrow screens (readable two-column layout); verify text
    sizes, truncation and popover placement.
-   Confirm no horizontal overflow or clipped controls.
-   Verify the installed PWA updates and opens offline after the shell
    has been cached.

### Workspace and data

-   Create, edit, complete, archive and delete synthetic test records as
    appropriate.
-   Verify life-area links and record-to-record links.
-   Reload and confirm persistence.
-   Test JSON export and restore using a disposable test copy.
-   Verify no existing records are lost or silently rewritten.

### Feature-specific regression

-   Task dates, repeat schedules and completion advancement; verify the
    removed recurring filter does not affect task-level repeat behavior.
-   Calendar Month, Week and Agenda navigation; Today must open the live
    12-hour view and return to the current local date/time.
-   Right-sidebar mini-calendar previous/next month navigation,
    selected-day navigation and month/year rollover.
-   Live timeline includes timed entries from six hours before through
    six hours after now, including midnight/date boundaries; date-only
    entries are not assigned a time.
-   Live NOW marker remains centered while hour ticks and event
    positions advance; newly entering/leaving events refresh without a
    full application render.
-   Existing reminders still fire independently of timeline visibility;
    verify due/scheduled/custom reminders and acknowledgement.
-   Quick-add creation for Tasks, Projects, Goals and Info Vault,
    including life-area/project links.
-   Goal → Project → Task creation, optional standalone records,
    parentId normalization, legacy project-task relationship promotion
    and area-context traversal.
-   Unlimited nested subtasks: inline add/cancel/Enter/Escape,
    independent completion, no default date on inline-created subtasks,
    and correct global/life-area/project rendering.
-   Automatic Project progress with direct tasks and nested subtasks;
    adding/completing/archiving tasks updates the denominator and
    percentage; Projects with no tasks show no percentage.
-   Parent deletion preserves/promotes direct children without deleting
    deeper descendants; invalid parent types and hierarchy cycles are
    safely detached.
-   Filter tabs and counts across all four sections, including date
    filters and completed references.
-   Checkbox completion/reopening for tasks, projects, goals and
    references; confirm project/goal previous status is restored.
-   Four life-area visibility switches, independent pillar
    collapse/layout, and the separate whole-sidebar life-area-list
    collapse control.
-   Confirm legacy event, recurring, interest and milestone records
    remain in JSON exports and are not silently deleted or rewritten.
-   Sidebar Manage action navigates to the existing Manage life areas
    page.
-   Drag life areas in the sidebar, Manage Life Areas list and dashboard
    Life Overview; verify all views share the same order after a reload
    and, when configured, after cloud synchronization to another device.
    Test touch dragging and keyboard arrow-key movement.
-   Drag dashboard panels into a new order; verify order persists after
    reload, existing visibility toggles still work, hidden panels retain
    their relative positions, and no panel resizing controls appear.
-   Top-bar bell and record-editor Notification settings shortcut open
    the reminder section inside Settings & backup; verify notification
    controls, scheduled reminders and alert history remain available.
-   Rich-document editing, autosave, close/navigation save and legacy
    notes.
-   Reminder timing, acknowledgement, sound and notification
    permissions.
-   Cloud sign-in, local save while offline, upload, download, account
    matching, concurrent edits and deletion propagation.
-   Service-worker update prompt and offline shell if app-shell files
    change.

### Report honestly

Separate:

-   Checks actually run in the development environment.
-   Simulated tests using synthetic data.
-   Live Arianet tests (require actual credentials/network).
-   Real PC/phone tests (require the user's devices).

## 11. Security and privacy rules

-   Never commit the user's personal workspace export or backup.
-   Never include passwords, access tokens, refresh tokens, Service Keys
    or Secret Keys in source, docs, screenshots, ZIPs or commits.
-   Use only Arianet Publishable/Anon keys in browser code, with RLS
    enabled.
-   Do not disable RLS to make the app work.
-   Keep the user's account/session local to each browser profile.
-   Avoid adding third-party scripts, analytics or remote code without
    explicit need and approval.
-   Treat `localStorage` as browser-local application data, not
    encrypted storage. Keep dependencies and origin scripts trustworthy.

## 12. Architectural decisions and guardrails

1.  **One PWA:** desktop and mobile share the same application and URL.
2.  **Single-file app retained:** the current app remains vanilla
    HTML/CSS/JS with embedded CSS/JS; no routine framework migration.
3.  **Local-first:** local persistence remains the first save path;
    cloud is optional.
4.  **Single repository:** one main GitHub repository and manual
    upload/commit workflow.
5.  **One canonical workspace:** areas/items are stored once and
    rendered in multiple contextual views.
6.  **Schema version 1:** keep existing workspace data compatible;
    optional fields should default safely.
7.  **Arianet for sync:** selected because it was accessible to the user
    when Firebase and Supabase were not; verify all new external
    providers from the user's network before adopting.
8.  **Database and files remain separate:** future attachments should
    use object storage and store file references in workspace records.
9.  **Optional server-side Web Push:** registered PWA installations
    receive server-dispatched reminders through Arianet; the existing
    page-based reminder engine remains intact.
10. **Documentation stays lean:** `docs/PROJECT_GUIDE.md` is the single
    detailed technical/product handoff and owns the complete roadmap and
    release history. `README.md` is a concise GitHub landing page with a
    compact roadmap pointer and current-release summary. Do not duplicate
    the detailed roadmap or release chronicle in the README.
11. **Flexible optional item hierarchy:** use `parentId` for any
    parent-child relationship among Goal, Project, Task and Reference
    (displayed as Info Vault in the type menu); keep `relatedIds` for
    general links; preserve one canonical record per item. Do not
    silently detach children when changing a parent type to
    Inbox/legacy; warn before a type change that invalidates structural
    relationships.

## 13. Known limitations at v1.22.1

-   Capture intentionally creates a record with only its title and selected canonical type. Life Area, priority, dates, reminders, recurrence and rich document content are assigned later through the existing record editor.
-   Drag classification is scoped to Inbox records. Supported destinations are the global Goals, Projects, Tasks and Notes sections, a Life Area (area assignment only), or a visible type category within a Life Area (type conversion plus area assignment). It is not a general-purpose reparenting or drag-linking system for already-classified Goal/Project/Task/Note records; broader hierarchy management remains in Batch 14.
-   Touch classification uses a long-press gesture before dragging. Actual physical Android/iOS touch behavior and installed-PWA behavior still require device-side verification.
-   Inbox completion uses `completedAt` while retaining `status: 'unclassified'` for older-client schema-v1 compatibility. Older v1.21.2 clients do not display the completion state or completion control, but they continue to validate and load the record. Update all devices to v1.22.1 for a consistent completion UI.
-   No live Arianet account or multi-device sync test was performed for v1.22.0. The existing local-first queue path was retained; cross-device synchronization remains a user-side check.
-   v1.22.1 capture/menu and global-category drop behavior have not been verified in a full browser session, against a deployed GitHub Pages origin, on a physical phone or with a live Arianet account. Keyboard and pointer interaction must be retested on the deployed build.
-   The v1.21.2 Delete action is still permanent after confirmation, with
a five-second in-memory Undo window; it does not yet move records into
a time-limited Trash. Batch 14 specifies the future soft-delete,
retention, Restore and indefinite Archive behavior. Do not describe
Trash retention as implemented until that batch ships.
-   The current Arianet `dispatch_due_life_reminders()` SQL function
    still reads the compatibility `due` / `scheduled` mirrors and is not
    yet `dates[]` / `dateId` aware. It supports the first deadline and
    first ordinary date per item for closed-browser Web Push; update and
    test the SQL function before relying on Web Push for additional date
    entries.
-   One large `index.html` contains the app; no modular build system.
    Existing records now open in read-only view mode and require an
    explicit Edit action or a click on the title/content area to enter
    edit mode; new records open in edit mode. The full-screen option
    expands the app dialog to the viewport but does not hide browser
    chrome or invoke the browser Fullscreen API.
-   Item icons support system-wide defaults and per-record overrides.
    Settings defaults cover Task, Project, Goal, Reference and Item box
    only; legacy item types remain data-compatible but are not exposed
    as default-setting categories. Per-record overrides are stored on
    each item and synchronize through the existing record merge. Hiding
    a completion checkbox is supported only for completable types and
    leaves the separate Complete/Reopen action available.
-   Dashboard panels can be reordered but not resized; ordering is a
    single linear sequence that flows through the existing responsive
    two-column/one-column grid.
-   Hierarchy creation is context-driven through the universal Add item
    bar; there is not yet a general-purpose drag-and-drop or
    parent-selector UI for reparenting existing records. Each record has
    one structural `parentId`; multiple related records remain
    represented through `relatedIds`. Existing unambiguous Project →
    Task links are normalized automatically.
-   Goal, Project and Task progress counts all non-archived descendant
    Tasks through mixed-type branches. Completing a parent does not
    cascade completion to its children; progress is informational and
    does not automatically complete the parent record. Collapse/expand
    state is temporary and resets to expanded after a full reload.
-   Record Undo is a five-second, in-memory LIFO recovery window. It
    does not survive reloads and does not cover Archive, Life Area
    deletion or whole-workspace reset; reset and backup restore
    intentionally clear pending Undo snapshots.
-   Individual records cannot yet be manually drag-reordered. "Original
    order" in the shared sorting menu means the canonical stored array
    order; the other sort modes are calculated projections.
-   No automated test suite or CI pipeline in the supplied repository.
-   Browser workspace data is local to each browser/device unless cloud
    sync is configured.
-   Cloud sync uses polling and a pragmatic timestamp/tombstone merge,
    not realtime subscriptions or CRDTs.
-   The observed sync speed is user-reported; source polling interval is
    30 seconds while visible.
-   Arianet inactivity suspension/wake is not specially managed; no
    independent keep-alive runs when Life is closed.
-   No Arianet Storage/file attachments are implemented.
-   Theme, accent and general motion preferences are saved per
    device/browser and are intentionally not synchronized through
    Arianet.
-   General interface animations are subtle CSS/JavaScript effects;
    there is no animation authoring framework or timeline editor. Future
    components should use existing shared classes and
    `globalThis.LIFE_MOTION` primitives.
-   Interface sound effects are optional and default to off. Playback
    requires a user gesture to unlock; if audio is unavailable or an
    asset fails to load, the app continues without blocking other
    functionality and reports the failure in the browser console. There
    is no custom sound upload or sound-pack selector in this release;
    volume is adjustable per device in Settings → Appearance.
-   The Persona 3 Reload archive was excluded from the deployable
    release because it contains game-derived audio without license
    metadata. The seven separately uploaded COMSE files are included at
    the user's request, but their independent license status was not
    established and should be checked before public redistribution.
-   The in-page reminder scheduler is not reliable when Life/browser is
    closed. Optional server-side Web Push now covers registered devices,
    but depends on the Arianet Cron/webhook/Function pipeline, a valid
    subscription, browser/OS permission, connectivity and the
    five-minute scheduling interval.
-   The current repository does not include the old Python desktop
    service or Windows background-agent package, despite retaining
    conditional legacy hooks.
-   The v1.8.0 creation interface no longer offers Calendar event,
    Recurring activity, Interest / possibility or Milestone as new item
    types. Existing records of these types remain in the workspace and
    backups; no automatic conversion or deletion is performed. Legacy
    records can still appear in search, calendar or existing
    relationship contexts.
-   The Info Vault's current completion model supports active/open and
    completed references; archived references continue to use the
    existing archive/restore flow.
-   The live clock only positions entries with an explicit valid time;
    date-only entries are intentionally omitted from the time axis
    rather than assigned an arbitrary hour. Its event set refreshes
    every 60 seconds, while the clock position and labels update every
    second. Entries with identical timestamps are stacked vertically;
    very dense same-time clusters can still occupy a large portion of
    the fixed-height timeline.

## 14. Active roadmap and agent-ready implementation specifications

The roadmap below is the complete agreed product plan as of v1.22.1. Every batch is written so an AI agent receiving only the current source package, `AGENTS.md`, this guide and a commission for a specific batch can understand the requested outcome without asking the user to restate the feature. The source code remains authoritative for current implementation details; these specifications define the intended product behavior where a feature does not yet exist.

**Commissioning rule:** approval of this roadmap means the plan is approved, not that implementation is authorized. Implement only the batch or explicit scope the user commissions. If a requested behavior conflicts with the source's actual data model, stop before destructive changes, explain the conflict and propose a migration-safe resolution. Do not silently broaden the scope.

### Priority map

| Priority | Batches | Focus |
|---|---:|---|
| P0 — Core workflow and correctness | 13–16 | Inbox capture, item properties/hierarchy/trash, recurrence/calendar correctness, Life Area organization |
| P1 — Workspace and productivity | 17–23 | Navigation/Dashboard, contextual templates, focus tools, habits, trackers/mood, insights, document/profile customization |
| P2/P3 — Integrations and optional expansion | 24–27 | Weather, external calendar, Farsi localization, personal music player |

### Batch 13 — Inbox and capture workflow (delivered in v1.22.0)

**Purpose:** make capturing and classifying information fast enough that the user can add something without first opening a full record editor, while ensuring every captured object remains one canonical Life record.

**Required behavior**

1. **Inline type choice with Inbox as the default.** Add a type selector to the Inbox capture flow. It starts on `Inbox`; the user can choose one of the currently supported canonical item types before saving (Goal, Project, Task, Reference/Note, or Inbox where the UI permits returning to an unclassified capture). Use the current canonical type identifiers—do not introduce new types just for the selector. The visible label may follow the current Note/Notes terminology while the stored identifier remains `reference`.
2. **Creation follows the selected type.** When the user submits, create exactly one canonical record of the selected type. A selected Task must appear in Tasks, a selected Project in Projects, and so on; it must not first create an Inbox record and then leave a duplicate when converted. If the application offers post-creation type conversion, it must preserve the same record ID, content and safe relationships.
3. **Fast property assignment.** Make common Inbox processing properties reachable from the capture row or a compact inline expansion without opening the full document editor. At minimum, design the capture flow to assign a Life Area and the most frequently used properties already supported by the model (for example priority and date). Do not invent new property semantics; reuse existing model validation and property handlers. A full editor remains available for complex changes.
4. **Keyboard operation.** The type selector must support Up/Down arrow navigation, Enter to choose/submit according to the control's established pattern, Escape to close/cancel, and visible focus. Keyboard handling must not steal arrows from text entry while the title field is being edited. Retain standard browser accessibility behavior.
5. **Drag-and-drop classification.** Allow an Inbox record to be dropped onto a Life Area or one of its visible type/category destinations. Dropping onto a Life Area assigns that area's canonical ID in `areaIds`. Dropping onto a type-specific category performs a validated move/conversion to that canonical type and assigns the destination Life Area when the destination is area-scoped. Reuse the same record ID; never duplicate the item. If a move would invalidate `parentId` or other structural relationships, preserve valid relationships and surface a clear outcome instead of silently dropping links.
6. **Completion compatibility.** Inbox records must be completable/reopenable through the same shared completion rules used by other records. Batch 14 will add the per-record completion-enabled switch and must extend this behavior without creating a second Inbox-only completion mechanism.
7. **Persistence and sync.** Keep the existing local-first write path. Inspect the current `M.make('inbox', title)`, `change()`, `persist()` and Arianet queue before modifying it; these are known current patterns, not permission to bypass the current source. A capture must be saved locally before network sync is attempted.

**Interaction details**

- Preserve a low-friction title-first capture path. Optional fields must not turn every capture into a mandatory multi-step form.
- Provide clear visual feedback for the selected type and destination during drag-over/drop.
- On an invalid drop, leave the record unchanged and explain why; never remove it from Inbox before the destination mutation succeeds.
- Do not change global Inbox sorting, the canonical record model, legacy type preservation or the universal Add item hierarchy rules outside the commissioned requirements.

**Acceptance tests**

- Capture a default Inbox item and verify it remains in Inbox after reload.
- Create one item as each supported type and verify it appears once in the correct global list and Life Area projection.
- Assign a Life Area and common properties during capture, reload, export and restore, and verify them.
- Use only the keyboard to change type and submit; verify title text is not corrupted by arrow handling.
- Drag an Inbox item to a Life Area and to a type-specific destination; verify stable ID, no duplicate, correct `areaIds`/type, intact content and safe relationship behavior.
- Complete and reopen an Inbox item; verify there is one record and sync sees the same canonical mutation.
- Test offline capture, reconnect, and verify the record syncs without duplication.

**Delivered in v1.22.0:** the Inbox capture bar and global Quick Capture modal now share the same title-first fields and submit path. The type selector defaults to Inbox and offers Goal, Project, Task and Note (`reference`); optional fields assign one Life Area, existing priority and one date with an explicit Scheduled/Deadline choice. A selected Task with no explicit date retains the existing `M.make('task')` today-date default. Submission creates exactly one record directly as the selected type. Inbox rows can be completed/reopened through the shared completion action. Pointer-based Inbox classification supports mouse drag and touch long-press onto a Life Area or an expanded Life Area type destination. On narrow screens, a touch long-press opens the mobile sidebar as the destination tray and closes it after drop. Category conversion retains the record ID, notes, rich document, dates and general `relatedIds`, and assigns the destination area. **Refined in v1.22.1:** the capture properties were removed; capture now asks only for a title and type, with Inbox first. The direct type choice is made in a compact pop-up menu. Classification destinations now also include the global Goals, Projects, Tasks and Notes navigation sections.

**Compatibility decision:** Inbox completion is represented by the existing optional `completedAt` field while its canonical `status` remains `unclassified`. `Model.open()` and row rendering interpret that timestamp as Inbox completion. This deliberately avoids introducing a new Inbox status value that would fail validation in older v1.21.2 clients. Existing Inbox records need no migration; workspace schema remains v1. No Arianet table, backend or sync-protocol change was made. The existing local-first `change()` → `persist()` → `cloudQueueSync('push')` path remains the only write path.

### Batch 14 — Item management, properties, hierarchy, Archive and Trash

**Purpose:** give each record predictable completion controls, organize all properties in one place, make hierarchy manageable, and separate intentional long-term archiving from time-limited deletion.

#### A. Per-record completion availability

- Add an individual completion-enabled setting for each applicable record. It controls whether the record can enter completed state at all; it is not the same as hiding a checkbox.
- When completion is disabled, hide the checkbox **and** hide every Complete/Reopen action for that record, including row menus, detail views, editor controls and keyboard shortcuts. Do not leave a second path that can change its completion state.
- A disabled-completion record must not be counted as completed or contribute to completion progress. Preserve any historical `completedAt`/completion value when disabling the control unless a deliberate, documented migration is needed; the UI must not silently erase history.
- Keep the existing type-level `showCheckbox` setting separate. That setting controls whether the checkbox is drawn; it must not secretly disable completion or remove an explicit Complete/Reopen action. The new per-record switch is the authority for whether completion actions exist.
- Add the same behavior to Inbox items. Provide safe defaults for existing records so existing completion behavior is unchanged unless the user explicitly disables it.

#### B. Hide completed records

- Add a Hide completed preference to all applicable views: global Tasks/Projects/Goals/Notes, Life Area sections, item child lists and Dashboard panels where completion status is shown.
- Hiding completed is a view filter only. It must not change status, archive, delete, unlink, reparent or mutate `updatedAt` as if the record itself had been edited.
- Make the control discoverable and persistent. If preferences are per-view or per-type, use stable keys and document the scope; do not create separate inconsistent filter implementations.
- Completed records remain accessible through an explicit show-completed view/filter and the Archive rules below; do not confuse Hide completed with Archive.

#### C. Unified Properties window

Replace scattered property buttons/popovers with one organized Properties surface. It must be usable in read-only record view without entering text-edit mode, must work when the document itself is not open, and must not use stale editor context.

Organize the window into clear tabs or categories:

1. **Status:** active/completed state where completion is enabled; archive/trash status shown as read-only state when relevant.
2. **Priority:** existing priority values and model validation.
3. **Dates and deadlines:** all existing date entries, date type, date-only versus timed value, duration where applicable, and compatibility mirrors.
4. **Recurrence:** current repeat definition and weekly-day options once Batch 15 is present.
5. **Reminders:** reminder definitions and existing reminder delivery controls; a reminder timestamp must never be presented as a due date or Calendar event.
6. **Relationships:** parent, children, Life Areas and general related records, shown in separate categorized groups rather than one undifferentiated list.
7. **Completion:** the individual completion-enabled switch, distinct from checkbox visibility.

Use existing model/service methods for every property. Switching tabs must not lose unsaved changes. On mobile, the surface must fit the viewport and remain scrollable. Keyboard focus, Escape behavior and accessible labels must be maintained. If the record was deleted, archived or otherwise became unavailable while the popup is open, close or refresh the context safely rather than writing to a stale object.

#### D. Hierarchy and relationships

- At the top of a parent record's document/detail view, show clickable child-record icons and names when children exist. Clicking opens the canonical child record.
- Show sub-items inside the parent record, with collapse/expand controls. Provide Collapse all and Expand all for long trees; preserve sensible temporary UI state and avoid rendering every deep descendant as a flat unstructured list.
- Support detaching a child from its structural parent without deleting either record. Detach only `parentId`; preserve `relatedIds`, `areaIds`, content, dates, reminders and descendants.
- Support drag-and-drop linking/reparenting of existing records. Validate eligible types, self-links and cycles with the existing `Model` rules. Invalid moves must be rejected before mutating data. Keep `parentId` for one structural parent and `relatedIds` for general cross-links; do not use one as a substitute for the other.
- Progress calculations must be recomputed after attach, detach or reparent. No child should be lost or cascade-deleted.

#### E. Archive versus Trash — required product semantics

Archive and Trash are different destinations and must not be represented as two labels for the same state.

**Archive (indefinite retention):**

- A user may deliberately choose **Archive** for an item they want to keep but remove from active workflows.
- An archived item remains stored indefinitely until the user explicitly chooses another action. There is no automatic archive expiry and no automatic permanent deletion of archived items.
- Archived records are excluded from ordinary active lists, Dashboard attention, due/review queues and active reminder presentation as appropriate to the existing archive behavior, but remain searchable/browsable from the Archive interface.
- Provide Restore/Unarchive to return the item to its prior active context where possible. Preserve its canonical ID, document, dates, links, hierarchy, area associations and completion history.

**Trash (time-limited deletion):**

- Choosing **Delete** moves the item into a dedicated Trash/Deleted area. It does not immediately erase the record.
- Record the deletion timestamp and enough minimal metadata to restore the item to its prior context. Display the deletion date and remaining retention time (or scheduled permanent-deletion date) in Trash.
- The Trash retention period is configurable in Settings. Use **30 days as the initial default** unless the user explicitly chooses another period. Offer a small, understandable set of retention choices rather than an arbitrary numeric field unless the existing Settings design makes numeric input clearly preferable. Store the selected duration persistently and document its scope (workspace-wide, synchronized setting unless the source's current device-local settings model requires otherwise).
- A record in Trash may be **Restored** or **Archived** manually before expiry. Restore removes its trash state and returns it to the original active location, Life Area and valid hierarchy position. Archive removes its trash state and places it in indefinite Archive.
- If the user does neither, the item is **permanently deleted automatically** when its retention period expires. The application must not keep a permanent content record of every deleted item.
- Apply expiry on app startup and whenever the app returns to the foreground; while open, a periodic maintenance check may run. Do not rely on an interval firing while the browser/PWA is closed. Compare timestamps, not a count of timer callbacks. Expiry must run before expired records can reappear in ordinary views or sync as active items.
- A retention-setting change must have deterministic behavior. If the user shortens retention below an item's current age, show the effect before saving and do not silently purge data at the moment of an unrelated preference edit. Once confirmed, process newly expired trash records on the next maintenance pass.
- An item that was archived and is later deleted enters Trash with enough metadata that Restore can return it to Archive rather than incorrectly returning it to an active list. Deleting an archived record must not cause it to bypass Trash.
- Provide a clear empty-Trash/purge action only with an explicit destructive confirmation if implemented; it must not be confused with Archive. Do not make bulk permanent deletion the default path.

**Data integrity, hierarchy and synchronization for Archive/Trash:**

- Reuse the canonical record and existing archive/tombstone infrastructure where safe; do not create a second full copy of each record in a parallel archive database.
- Preserve children and unrelated relationships. Moving a parent to Trash or Archive must not cascade-delete descendants. If the current hierarchy model requires direct-child promotion to keep active children navigable, retain the original parent-link snapshot so a valid restore can reconstruct the prior tree; do not overwrite subsequent user reparenting choices.
- Preserve the current five-second in-memory Undo affordance as an immediate recovery from a mistaken Delete, but adapt it to undo the move to Trash. The record must then remain in Trash until restored/archived or retention expires. Undo snapshots remain temporary and are not themselves long-term deleted-record storage.
- Permanent expiry removes the record content and associated record-specific payload. Keep only the minimum sync tombstone metadata needed to prevent an offline device from resurrecting the item under the existing Arianet merge model. Do not retain full deleted objects indefinitely. Inspect `_sync.deletedItems`/related merge behavior and document any tombstone retention limitation before implementation; a safe no-resurrection strategy takes precedence over aggressively deleting a tiny tombstone immediately.
- Sync Archive/Trash state and restore operations consistently across devices. A stale offline copy must not resurrect a record after the user deletes it or restore it after an explicit Archive/Trash transition. Do not claim cross-device purge correctness until merge tests cover online/offline ordering.
- Existing backups must continue to restore. Add migration/default logic for old archived/deleted states without silently discarding records. If a prior deletion timestamp does not exist, migrate conservatively (do not immediately purge legacy records); explain the chosen migration timestamp in the release note.

#### F. Interface location

- Provide dedicated Archive and Trash interfaces outside the old Settings list of deleted/archived records. Remove the redundant old deleted-record list from Settings once the new destinations are available.
- Archive and Trash should each show useful counts, empty states, search/filter where justified, and clear actions (Restore/Unarchive; Restore/Archive in Trash). Keep the two interfaces visually and semantically distinct.
- Keep active record lists free of archived and trashed records. Calendar, Dashboard attention, task counts, hierarchy and search must apply consistent rules.

**Acceptance tests**

- Disable completion on an individual record and verify all checkboxes and Complete/Reopen actions disappear in every surface; verify progress excludes it. Re-enable and verify history remains intact.
- Hide completed items and verify they are only filtered from view; show them again without any data change.
- Edit every Properties category in read-only view and verify the correct canonical record is saved; test stale/deleted record context and mobile/keyboard operation.
- Attach, detach and reparent nested records; reject self/cycle links; verify child records, unrelated relationships and calculated progress.
- Archive an item and verify it remains after 30+ days of simulated time, is absent from active queues and can be restored.
- Delete an active item; verify it enters Trash, displays expiry, can be restored or archived, and is not immediately erased.
- Delete an archived item; restore it and verify it returns to Archive.
- Simulate expiry and verify un-restored/unarchived content is permanently purged while minimum sync tombstone behavior prevents resurrection.
- Test parent deletion, child preservation, Undo, backup/restore and multi-device merge ordering.
- Verify Settings no longer contains the old deleted-record list and the new Archive/Trash destinations are independently accessible.

### Batch 15 — Recurrence, scheduling and Calendar correctness

**Purpose:** make recurring work represent dated occurrences, improve weekly scheduling and fix date/reminder/duration semantics without duplicating canonical Tasks.

#### A. Recurrence definition and occurrences

- Preserve one canonical recurring record and its recurrence definition. Do not create an unbounded series of duplicate Task records to represent repetitions.
- Add stable occurrence identity/history linked to the canonical record. At minimum, each occurrence needs its stable ID, local scheduled/due date (and time when present), completion state, completion timestamp, and any skip/reschedule outcome needed by the UI.
- Completing the current occurrence completes that occurrence only. The completion must not cause a second active copy of the same Task to appear immediately. The recurrence definition remains available and the next occurrence is calculated from it.
- Keep completed occurrences visible in the record's history and in any relevant habit/calendar history. Editing the recurrence pattern must not rewrite or erase past occurrences.
- Display the next occurrence only when it enters a defined upcoming window. Use a **7-day upcoming window as the initial default**; make the window a single clear setting if configurability is useful. A completed occurrence must not display a duplicate active row during the gap before the next one becomes relevant.
- A missed occurrence must not be silently marked complete or skipped. Keep it visible as overdue until the user completes, skips or reschedules it. Skipping must be an explicit action and must preserve a history entry. Rescheduling must update the occurrence without silently rewriting the recurrence rule.
- Define the behavior for edits made while an occurrence is active, when due dates are changed, and when the user changes recurrence frequency. Existing history remains immutable except for an explicit edit action.

#### B. Recurrence patterns and dates

- Preserve existing daily, weekly and monthly recurrence behavior and legacy defaults.
- Add a custom weekly selector with seven independently selectable weekdays. Any non-empty combination is valid (for example Saturday, Sunday, Wednesday and Friday). Do not force a single weekday or a Monday–Friday preset.
- Calculate the next matching local calendar date correctly across week, month and year boundaries. Store enough information to distinguish a date-only occurrence from a timed occurrence. Do not create off-by-one dates during daylight-saving or timezone changes.
- If no weekday is selected, prevent saving and explain the requirement. Editing an old weekly pattern must not silently rewrite its recurrence definition.
- Establish clear semantics for timezone changes: date-only entries stay on their intended local calendar date; timed entries preserve the chosen instant or the explicitly selected local wall time according to the existing canonical date model. Document the adopted behavior and test it.

#### C. Reminders, Calendar and duration

- A reminder is a notification instruction, not an event or deadline. A reminder timestamp must never be rendered as a Calendar event date or used to determine overdue status.
- Map reminder delivery to the correct occurrence where supported. Completing/skipping/rescheduling one occurrence must not leave reminders firing for the completed or superseded occurrence.
- Fix recurring reminders that remain active or trigger repeatedly after the occurrence is complete. Test browser alarms, NotificationDelivery and Web Push compatibility without casually changing the existing delivery infrastructure.
- Add an item duration value for timed/scheduled work. Define whether it is minutes or an end timestamp in the data model and validate positive, bounded values. Use it to calculate the visual end of the item in Live Clock and applicable Calendar views; do not treat a reminder time as the start/end.
- Date-only records must remain date-only and must not be assigned a fabricated time. Preserve current Live Clock behavior for records without an explicit valid time.
- Add the requested continuous but restrained deadline-attention animation only to genuinely active overdue/due-soon records. Respect `LIFE_MOTION` and `prefers-reduced-motion`; avoid high-frequency layout work, battery-draining loops and motion in hidden/offscreen rows.

#### D. Migration and compatibility

- Design the occurrence model before implementation. Inspect `Model.fresh()`, `Model.validate()`, date normalization, old `due`/`scheduled` mirrors, `dates[]`, `ReminderEngine`, Calendar projections, local persistence, JSON export/restore and Arianet merging.
- Existing repeating records must migrate with a safe initial occurrence; do not fabricate completed history that cannot be proven from the current data.
- Preserve schema v1 unless a migration is demonstrably needed. If new fields fit the existing optional-field pattern, define defaults and legacy fallback. If schema migration is needed, plan backup, validation, rollback and older-client compatibility before coding.
- Ensure the occurrence history survives export/restore and merges deterministically across devices. Stable occurrence IDs are mandatory to avoid duplicate history rows after synchronization.

**Acceptance tests**

- Complete a recurring Task and verify only that occurrence becomes completed; no duplicate active copy appears immediately.
- Advance simulated time into and out of the upcoming window; verify next occurrence visibility is stable.
- Complete, skip, miss and reschedule occurrences; verify each history entry and reminder state.
- Change recurrence rules and weekdays; verify previous occurrence history is unchanged.
- Test every weekday combination edge case, month/year boundary and timezone/date-only boundary.
- Verify reminder dates never create Calendar events and completed occurrence reminders stop.
- Verify duration in Live Clock/Calendar without changing the true due date.
- Export/restore, sync two devices in different edit orders and confirm no occurrence duplicates or resurrection.
- Test continuous attention motion with animation disabled and OS reduced motion enabled.

**Dependency:** Batch 15 must be completed before Batch 20 Habit Tracker.

### Batch 16 — Life Area organization and review

**Purpose:** make Life Areas easier to browse and review while keeping their canonical data and global item organization consistent.

**Views and layout**

- Add a Grid/List switch to Life Area browsing. Grid cards should favor quick scanning; list rows should support denser browsing and longer names. Both views must use the same canonical area records and lead to the same area detail page.
- Persist the chosen mode. Prefer a workspace-wide default plus per-area override only if the interface needs genuinely different layouts; do not create redundant preference values.
- Improve hover/focus and scroll behavior so browsing cards or long lists is practical on desktop and mobile. Hover-only controls must have an equivalent touch and keyboard path.

**Sorting and filtering**

- Add useful Life Area sorting/filtering such as original order, alphabetical, recently updated and review/attention state where meaningful.
- Keep original order recoverable and use the existing shared sorting conventions. Do not create a second independent item sorter or silently mutate `db.areas` when the user chooses a calculated sort.
- Filters must not detach an area or hide its records from global item views. Empty states must distinguish “no records” from “all records filtered out.”

**Appearance**

- Allow a user-selected background color for each Life Area. Use validated color values, readable contrast and theme-aware text/controls. Do not store arbitrary CSS or HTML from a color field.
- Keep per-area background changes presentation-only and preserve them through backup and Arianet sync only if they are workspace preferences in the existing model.

**Review workflow**

- Show a clear review indicator/counter for areas that need attention. Meaningful changes to the area's records (creation, content/property update, move, archive/restore or relationship change) should mark the area as needing review again. Merely opening the area, changing a display filter or scrolling must not.
- Provide an explicit Mark reviewed action and persist review timestamp/state. If an area belongs in Dashboard attention, remove it only after the review action is completed.
- Show an indicator when an area contains hidden categories/sections, so content is not silently “missing” just because a type subsection is toggled off.
- Keep review events keyed by canonical Life Area ID; do not create duplicate area records or rely on list position.

**Acceptance tests**

- Switch Grid/List, reload and verify preference persistence across desktop/mobile widths.
- Sort/filter, restore original order and verify global views are unchanged.
- Change area backgrounds and verify contrast, theme interaction, backup and sync.
- Modify an area's meaningful content and verify review attention returns; view-only actions do not reset it.
- Mark reviewed and verify Dashboard counter updates.
- Hide a category containing records and verify the area shows a hidden-content indicator; restore visibility and verify records remain intact.

### Batch 17 — Navigation, sidebar and Dashboard customization

**Purpose:** make the workspace shell configurable without breaking route history, active record context or the Dashboard's core attention workflow.

#### A. Sidebar configuration

- Let the user show/hide individual global sidebar sections and individual Life Areas.
- Allow reordering of visible sections and areas where it is meaningful. Preserve each Life Area's independent expansion state and the overall Life Area tree collapsed/expanded state.
- Provide Restore defaults. Restoring defaults resets only navigation visibility/order; it must not delete, reorder or modify canonical records.
- Persist preferences using the current settings/device-preference conventions and preserve cloud merge behavior for workspace preferences.
- Provide accessible reorder controls (keyboard as well as drag); never make drag the only way to configure navigation.

#### B. Back/Forward navigation

- Add explicit Back and Forward controls where they fit the shell and integrate with the browser History API/popstate.
- Record meaningful navigation transitions: destination, selected record, relevant Life Area, filter/sort and editor context where safe. Do not push a new history entry for every render, tab switch or UI-only state update.
- Restore the relevant page and context on Back/Forward. Avoid duplicate/stale entries when returning to the same destination or when a record was deleted/archived after a history entry was created.
- Browser/Android Back should close transient UI in the established order (for example full-screen editor, dialog/drawer) before navigating to the previous page; at the root with no in-app history, allow the browser/OS to handle Back.
- Preserve pending editor draft/save guards. Navigation must not silently discard unsaved content.

#### C. External app/website shortcut launcher

- Let the user add, edit, reorder and remove shortcuts with a display name, icon and URL.
- Open a shortcut using ordinary external navigation (new tab/window only where the user agent permits). Do not iframe/embed target websites, proxy them or bypass their authentication/CORS/security restrictions.
- Do not store passwords, cookies or credentials. Validate and allow only intentional safe URL schemes (normally `https:` and, when explicitly needed, `http:` or `mailto:`); reject script/data URLs.
- Shortcuts are links, not integrated providers. Do not claim Life can read external service content.

#### D. Dashboard panels and layout

- Add a Recents panel with a short, bounded list of recently opened canonical records. Store only record IDs and local access timestamps in a bounded device-local history (for example the most recent 20 records); do not copy record content into the recents store. Remove or skip records that no longer exist, are in Trash or are otherwise unavailable. Clicking opens the original record.
- Improve panel layout so visible panels expand naturally to use available space when other panels are hidden. Avoid fixed empty holes caused by hidden panels. Preserve user ordering; do not resize or reorder panels automatically in a way that overwrites the user's saved order.
- Add optional preset Dashboard appearances, including seasonal/holiday looks. Functional visibility/layout customization takes precedence over decoration. Themes must not impair contrast or readability.
- Keep the existing welcome message behavior (visibility, reappearance cadence, typing and jingle) independent of panel order. Do not regress the v1.19.0/v1.19.1 behavior.

#### E. Dashboard Attention destinations

The Attention area must have four distinct destinations, each with a count and a click-through list:

1. **Unclassified Inbox:** records still in Inbox awaiting classification/processing.
2. **Life Areas to review:** areas whose persisted review state indicates review is due.
3. **Tasks without a date/time:** active Tasks that have no meaningful canonical deadline or scheduled date/time. A reminder timestamp alone does not count as a Task date/time.
4. **Overdue:** any active, incomplete, completion-enabled record with an explicit due/deadline date earlier than the current local date/time. This category includes applicable Tasks and other completable record types; it excludes completed records, records with completion disabled, archived records, Trash records, reminder timestamps and ordinary future scheduled start times. For a date-only deadline, mark overdue once the local calendar date has passed; for a timed deadline, compare the actual due instant. If a record has several deadlines, list it once and show the earliest currently overdue deadline.

Each destination must lead to a filtered list, not just a number. Counts must use the same filters as the list to avoid mismatches. Completing, rescheduling, archiving or deleting an item must update the count immediately after persistence. Overdue items are not automatically completed, archived or deleted.

#### F. Notification bell and Settings navigation

- Convert the reminder bell into a dropdown/notification panel showing missed notifications, relevant alarm history and unread/new state based on the existing reminder history. It is a presentation surface over existing reminder data, not a second notification database.
- Preserve acknowledgement/dismissal semantics and links to the related canonical records. Do not re-deliver already acknowledged notifications merely because the panel was opened.
- Make Settings categories collapsible with their expanded/collapsed state persisted according to existing preference conventions. Keep navigation stable when a category contains an error.

**Acceptance tests**

- Hide/reorder sidebar sections and areas; restore defaults; verify no records or expansion state are lost.
- Navigate through multiple pages, records, filters and overlays; test explicit controls, browser Back/Forward and Android Back; verify no duplicate history pushes and no draft loss.
- Create/edit/remove an external shortcut and reject unsafe URL schemes.
- Open records and verify Recents ordering, cap, reload behavior and removal of unavailable records.
- Hide Dashboard panels and verify remaining panels fill layout without gaps while saved order and Welcome behavior remain intact.
- Independently trigger each of the four Attention categories and verify counts, filters, date semantics and updates after completion/reschedule/archive/delete.
- Verify notification bell history/acknowledgement and that reminders are not re-fired by viewing the panel.
- Collapse/expand Settings categories and verify state persists.

### Batch 18 — Contextual workspace templates and custom item terminology

**Purpose:** adapt Life's labels and initial structure for contexts such as University and Work while using the same canonical record types, editor, relationships and storage model.

**University template**

- Allow a Life Area to use a University template. It may provide suggested structure and contextual labels such as Project → Course, Task → Assignment, Goal → Learning goal and Reference → Note/Lecture notes.
- Subjects/courses should be represented by existing Projects or Goals; assignments, exams and study actions by existing Tasks; professors, course codes, lecture notes and reference material by existing Notes/References; study plans by Projects with nested Tasks.
- Optional course metadata (for example professor, course code, semester/term) may be introduced as scoped optional metadata only if the current model can validate, export, sync and render it cleanly. Do not create a new Course or Assignment item type.

**Work template**

- Allow a Life Area to use a Work template with contextual terminology such as Project → Client project or engagement where useful, Task → Action item, Goal → Objective and Reference → Note/Resource.
- Support professional groupings such as clients, projects, deliverables, meetings and reference material through existing Life Areas, Projects, Tasks and Notes.
- Make templates editable/reusable; do not hard-code one user's specific employer, university or courses into the app.

**Terminology rules**

- Store canonical identifiers only (`goal`, `project`, `task`, `reference`, `inbox`). Contextual wording is a display-label map scoped to the selected Life Area/template.
- Apply the same label consistently to the Add item menu, section headings, filters, search results, property panels, sorting labels, breadcrumbs and empty states.
- Sorting, completion, relationships, sync and export continue to use canonical types. Mixed-type hierarchy remains supported by the existing `parentId` model.
- Provide a clear way to return to standard labels without changing records. Existing untemplated Life Areas keep current terminology.

**Acceptance tests**

- Apply University and Work templates to separate Life Areas; verify only their display wording and optional template metadata change.
- Create and nest canonical items within each template; verify stored types, filtering, progress, links, backup and sync are unchanged.
- Switch a template off or edit its labels; verify no record conversion or data loss.

### Batch 19 — Productivity tools: Pomodoro and Eisenhower Matrix

**A. Pomodoro / focus timer**

- Add a focus timer with configurable work-session duration, short break, long break and the number of work sessions before a long break. Provide Start, Pause, Resume, Skip where appropriate and Reset with clear current phase/countdown display.
- Let users optionally enable completion sound and browser/in-app notification. Route interface feedback through `LIFE_SOUND`; do not reuse reminder alarm audio or mutate ReminderEngine schedules.
- Allow an optional association with an existing canonical Task. The timer must not create a new Task just because a focus session starts.
- Make the timer available from an optional Dashboard panel and/or sidebar destination. Visibility is user-configurable.
- Keep timing accurate during navigation and background-tab throttling. Store a start/end timestamp or equivalent absolute deadline and derive remaining time from the clock; do not assume `setInterval` fired on schedule. Recompute when the tab becomes visible again. If persistence across reload is provided, restore the session from timestamps rather than restarting the full interval.
- Define whether a session is paused or continues when Life closes; default to continuing elapsed wall-clock time if the end timestamp has passed, but do not claim alarms/notifications can fire after the browser is fully closed unless a supported platform mechanism is actually configured.

**B. Eisenhower Matrix**

- Provide four labeled quadrants: Urgent + Important, Not Urgent + Important, Urgent + Not Important, Neither Urgent nor Important.
- Users can add/link existing canonical records to a quadrant and move records between quadrants. A matrix card is a projection/reference to the original record, never a cloned Task.
- Define a single current quadrant per record unless a future request explicitly requires multiple matrix placements. Store the assignment against stable record ID using an optional record field or a single normalized assignment map; do not keep duplicate arrays that can disagree.
- Clicking a card opens the original record. Removing it from the Matrix only clears its matrix assignment; it does not archive/delete the record.
- Completed records may be hidden by default but must not be deleted from the underlying assignment/history. Archived/Trash records are excluded from the active matrix and must reappear appropriately if restored.
- Provide responsive desktop/mobile layouts and keyboard/touch movement controls as alternatives to drag-and-drop.

**Acceptance tests**

- Run/pause/resume/reset through work and break cycles; background the tab and verify remaining time is correct after return.
- Navigate between pages while a timer runs; verify it does not restart or create multiple timer loops.
- Associate a session with an existing Task and verify no duplicate item is created.
- Add/move/remove Matrix entries; verify one canonical record, persistence, correct quadrant and no deletion on removal.
- Complete, archive, Trash and restore a record; verify its Matrix placement behaves as specified.

### Batch 20 — Habit tracker

**Dependency:** Batch 15 occurrence history must be implemented and stable before this batch begins.

**Purpose:** give repeating personal behaviors a simple, visual check-in surface without creating a competing task or completion system.

- A Habit is a presentation/configuration record linked to one existing recurring Task by stable Task ID. The Task remains the canonical object for recurrence, due dates, reminders and occurrence completion.
- Require linking to an existing repeating Task. If a suitable Task does not exist, offer to create one through the normal Task flow and then link the Habit to it; never create a second independently completable Task.
- Let the user set a Habit display name and icon. These labels/icons are Habit presentation metadata and do not overwrite the linked Task title or per-record item icon unless the user edits the Task itself.
- Show large, easy-to-tap Dashboard checkboxes for the occurrence due today or currently relevant. A Habit check-in must call the same occurrence-completion operation used by the linked Task; it must not write a parallel boolean completion state.
- Provide weekly, monthly and yearly views with dated completion history, consistency/streak information and meaningful progress. Use occurrence IDs from Batch 15 so edits to the recurrence definition do not rewrite historical completions.
- Support multiple Habits, ordering and optional Dashboard/sidebar visibility. If the linked Task is archived or moved to Trash, explain or hide the Habit consistently; restoring the Task restores the link. Deleting a Habit configuration must not delete the Task.
- Handle a recurrence definition changing, a Task being completed/skipped manually outside the Habit view, and sync from another device without creating duplicate habit check-ins.

**Acceptance tests**

- Link a Habit to a repeating Task and verify both surfaces show the same occurrence state.
- Check in from Dashboard and from Task detail; verify one occurrence completion/history entry.
- Change recurrence rules and confirm earlier history remains unchanged.
- Test weekly/monthly/yearly summaries, multiple Habits, archive/Trash/restore and multi-device merge.

### Batch 21 — Personal tracker builder and mood diary

**A. Custom numeric trackers**

- Let the user create custom trackers for measurements or periodic values such as weight, spending, body measurements, savings, reading time, water intake or exercise duration. These are examples, not pre-created fixed categories.
- Each tracker has a name, icon, optional color, unit, numeric precision/validation, optional description and display order.
- The user can add dated values, edit historical entries and delete an individual entry with confirmation. Each entry has a stable ID, local date/time semantics and numeric value. Allow multiple entries on one day unless a simple per-day constraint is explicitly chosen and documented; the UI must make same-day values distinguishable.
- Draw an automatically updating line graph from the saved values. Changing, adding or deleting a value updates the graph immediately after persistence. Provide useful week/month/year/all-time ranges and clear empty/no-data states.
- Display units consistently and do not combine incompatible units in one series. Validate numeric input and date boundaries. Avoid misleading interpolation or smoothing that implies data the user did not enter.
- Provide optional Dashboard/sidebar access to each tracker. Tracker entries are not Tasks and must not appear as incomplete work.
- Use a lightweight native SVG/canvas/browser chart implementation where practical; do not add a large framework solely for a basic line graph.

**B. Mood diary**

- Provide a daily mood entry with an emoji selector and optional free-text note. Keep one primary mood entry per local calendar day; editing that day updates the same entry rather than creating accidental duplicates. If multiple notes per day are later required, treat them as an explicit extension.
- Provide calendar and chronological list/history views, plus simple trend summaries over time. Do not infer diagnoses or present mood data as medical conclusions.
- Keep mood entries separate from Tasks, Habits and numeric trackers. Provide optional Dashboard visibility and clear empty/privacy states.

**C. Data handling**

- Define tracker and mood structures in the workspace model only after assessing schema-v1 optional-field compatibility, validation, export/restore, cloud merge and old-client behavior.
- These records are private personal data. Keep them local-first and do not add analytics transmission or a new external storage provider. If synced through the user's existing Arianet workspace, preserve the current private single-user/RLS model.

**Acceptance tests**

- Create multiple trackers with different units, add/edit/delete readings and verify graphs/ranges/units.
- Test decimal validation, date-only entries, multiple readings on a day and empty states.
- Create/edit mood entries for multiple days; verify one entry per local day, notes, calendar/list navigation and trend rendering.
- Export/restore and sync tracker/mood records; verify stable IDs and no duplicates.

### Batch 22 — Personal statistics and insights

**Dependency:** Batch 20 Habit history and Batch 21 tracker data must be available before insights that rely on them are implemented.

**Purpose:** surface useful patterns about the user's organization and follow-through without turning Life into invasive analytics software.

Potential insight categories:

- App visit frequency and meaningful usage patterns.
- Most/least recently interacted-with canonical records and Life Areas.
- Completed Tasks and Habit occurrences over selected periods.
- Daily/weekly/monthly productivity summaries.
- Activity distribution by Life Area and changes in review/attention state.
- Task completion trends and recurrence consistency.
- Personal numeric tracker trends and mood history summaries where those features are enabled.

**Implementation rules**

- Prioritize actionable insights (for example, an area that has not been reviewed recently) over vanity counts (for example, raw click totals).
- Derive measures from canonical records and the history structures created in Batches 15, 20 and 21 wherever possible. Do not create a competing full event log if timestamps and stable histories already answer the question.
- For metrics that genuinely require interaction events, record the minimum event data needed, aggregate where possible, define retention and provide a clear way to disable or clear it. Keep metrics private and local-first unless the user explicitly requests cross-device sync.
- Distinguish “not enough data” from zero activity. Explain the time window and metric definition. Avoid false precision and avoid ranking the user as “productive/unproductive.”
- Make the Insights panel optional and ensure the application remains fully usable when it is disabled.

**Acceptance tests**

- Compare generated summaries with controlled sample records and occurrence/tracker histories.
- Verify filters/time ranges, empty states and update behavior after completing, deleting, archiving or restoring records.
- Clear/disable optional event data and verify the rest of the workspace is unaffected.
- Confirm private data does not leave the browser except through the already-configured user-requested workspace sync.

### Batch 23 — Rich document editor and personal workspace customization

**Purpose:** expand the existing editor's command/formatting ergonomics and visual customization, then add a small personal profile surface. This batch extends the existing `RichDocument` adapter and native `contenteditable`; it is not a rewrite of the editor or a multi-window workspace project.

#### A. Formatting interaction modes

- Add a Settings option to switch between the existing word-processor-style toolbar and a slash/command-oriented formatting mode. Persist the preference using the existing appearance/settings convention.
- Both modes must call the **same existing `RichDocument` commands**, normalize to the same structured document JSON and serialize through the same save/autosave path. They are alternate controls, not separate document formats.
- Preserve the current toolbar mode as a complete usable option. Preserve all existing slash commands, `documentBlockRegistry`, `registerDocumentBlock()`, keyboard behavior, find/replace and block factories.
- In command mode, the menu must open at the current caret/selection position, not at the top of the editor or viewport by default. Preserve and restore the selection before applying a command. Reposition the menu when near viewport edges so it remains visible, scrollable and usable on mobile.
- Provide clear keyboard operation: typing `/` in the intended empty paragraph/context opens the menu; arrow keys move through options; Enter applies; Escape closes without modifying the document. Typing ordinary text or a slash in an unsupported context must not unexpectedly open a menu. Prevent duplicate menus and stale selection references.
- Expand the command catalogue using the existing registry/factory pattern. Do not add one-off hard-coded command branches for every new block type.

#### B. Text, title and table formatting

- Support left, center and right text alignment for supported paragraph/heading blocks and table-cell content. Store alignment as validated structured attributes; preserve it through `RichDocument` normalization, HTML conversion, save/reopen, copy/paste where supported and RTL/LTR rendering.
- Keep semantic direction separate from visual alignment. RTL paragraphs must not unexpectedly flip their text direction merely because a user chooses right/left alignment.
- Allow document title presentation to be bold and/or italic and to use a selected title color. Keep the title text itself intact and searchable; store presentation attributes separately from the title string. Validate color values and maintain sufficient contrast in light/dark themes.
- Add custom table styling, including safe background/accent/border colors and readable header/body contrast. Styling must not introduce arbitrary CSS or unsafe HTML into saved documents.
- Make tables resizable through bounded column-width controls (and row sizing only if the current editor can support it reliably). Preserve rectangular tables. Continue to prohibit merged cells, formulas and nested tables; do not regress existing Tab navigation, copy behavior, clipboard escaping or code-block behavior.
- Keep table resize handles accessible by keyboard/touch. On narrow screens, prevent the editor from forcing global horizontal page overflow; use contained table scrolling or responsive layout.

#### C. Dividers and page appearance

- Add divider thickness and shape/style choices (for example solid/dashed/dotted) through a small validated preset set. Store semantic divider attributes, not arbitrary CSS text. Ensure the divider remains readable in light/dark themes and export/restore.
- Add preset document page backgrounds and optional background colors. Presets must preserve text contrast and have a neutral fallback if an old client does not understand a style.
- Add optional document header image/style. User images must use binary-safe storage such as IndexedDB; do not place base64 blobs in `localStorage` or the workspace JSON. Decide whether images sync/backup before implementation; default to local-only assets unless a clear approved cross-device requirement exists.
- Make the document icon more prominent/larger where requested while retaining the existing per-type defaults and per-record icon override precedence. Do not create a new icon settings model.
- Keep visual choices presentation-only where possible and do not mutate the document's substantive text/content.

#### D. User profile

- Add a Personal profile section in Settings with a display name, optional profile picture and optional user-controlled profile details.
- Keep profile data private and local-first by default. Do not sync profile picture/binary data through workspace JSON or Arianet unless the user explicitly approves the scope and the storage approach is designed.
- Store profile images in IndexedDB or a suitable binary storage adapter with file-size/type validation, removal and backup policy. A profile without a picture must look complete.
- Do not require the user to provide sensitive personal information; every field beyond display name is optional.

#### E. Existing editor defects and regression scope

Reproduce and verify these reported issues against the current source before making a fix:

- Full-screen/editor scrollbar and scroll-position behavior, including the previously reported caret-position/character preservation issue.
- Bullet/list spacing after deleting a list item or empty row.
- Slash-menu caret anchoring, selection restoration, viewport-edge placement and missing/incorrect options.
- Table editing, resizing, alignment, styling, keyboard navigation and mobile overflow.
- Title formatting and title color across view/edit modes.
- Divider rendering and page backgrounds in light/dark themes.
- Save/autosave, view-only mode, explicit Edit, Save & close and Escape/full-screen behavior.

The known v1.21.2 native scrolling and caret-preservation fixes are already delivered; treat them as regression checks rather than reimplementing them without evidence. Do not add simultaneous document windows or split editing under this batch.

**Acceptance tests**

- Switch formatting modes and verify every command produces identical normalized document JSON and survives save/reopen.
- Invoke slash commands at multiple caret positions, near all viewport edges and on mobile; verify selection/character preservation and keyboard behavior.
- Align paragraphs, headings and table cells in LTR/RTL; verify save/reopen, copy and theme changes.
- Apply title bold/italic/color and table colors/resizing; verify readable contrast and rectangular table invariants.
- Change divider style and page presets; verify rendering in both themes and on mobile.
- Add/remove profile name/photo; verify local persistence and that no binary is inserted into localStorage or workspace JSON.
- Run a full editor regression for view/edit mode, autosave, Save & close, Escape, full-screen, lists, tables, toggles, code blocks, links and find/replace.

### Batch 24 — Weather integration

**Purpose:** add a useful, optional current-weather panel without making Life depend on an unreliable or inaccessible external service.

- Let the user choose a city/location explicitly; do not silently rely on a precise location lookup. Save the chosen city using the appropriate preference scope.
- Add a toggleable Dashboard weather widget showing current conditions and a concise forecast only if the selected provider can reliably supply it.
- Provide Celsius/Fahrenheit selection, visible last-updated time, loading/error/offline states, and a manual refresh path. Cache the last successful response with a clear stale-data label.
- Select a documented API only after checking accessibility from the user's network/environment, CORS support, authentication requirements, rate limits, price/free-tier limits, privacy and terms. Do not scrape arbitrary weather websites.
- Never embed a secret API key in the static GitHub Pages source. Prefer a provider that supports safe public client requests or explicitly propose the minimal secure backend required.
- If offline or blocked, the widget must fail gracefully and must not block Dashboard startup or local workspace use.

**Acceptance tests**

- Select/change city and units; verify displayed location, units and persistence.
- Test loading, success, stale cache, API error, rate limit, offline and unavailable-provider behavior.
- Verify no secret appears in source, local logs, README or ZIP.

### Batch 25 — Automatic calendar integration

**Purpose:** connect Life's canonical dates to an external calendar without generating uncontrolled duplicates or exposing OAuth credentials.

- Treat Google Calendar as a candidate, not a fixed provider decision. Compare available providers, account requirements and accessibility from the user's network before committing.
- Begin with one clearly defined one-way flow (import or export) and make its direction explicit in the UI. Do not implement two-way sync until one-way identity, update and deletion behavior is proven.
- Map only intended Life records/date types. Reminder delivery times must not become calendar events. Use stable external-event IDs and local mapping metadata to prevent duplicates.
- Design OAuth/token handling securely. Do not put client secrets, refresh tokens or service secrets in static browser code or repository files. If a backend is necessary, explain the operational cost and keep it minimal.
- Define conflict policy, timezone behavior, all-day/date-only behavior, recurrence mapping, offline changes, deletion/archive behavior, duplicate detection and retry handling before coding.
- Integrate with the existing Calendar projections and canonical `dates[]`; do not create a second task/event engine.
- Make connection status, last sync, errors and disconnect/revoke actions clear. Disconnect must not erase the user's original Life records.

**Acceptance tests**

- Verify one-way create/update/delete mapping, stable IDs and duplicate prevention.
- Test date-only, timed, recurring and timezone-boundary events.
- Test offline edits, retries, conflicts, disconnect/reconnect and token revocation.
- Verify credentials are not exposed in static source or committed artifacts.

### Batch 26 — Farsi localization

**Purpose:** provide a complete Persian-language, RTL-capable application rather than merely flipping text direction in selected editor blocks.

- Establish a localization layer for all user-visible strings. Do not scatter one-off Persian string conditions through render functions. Store translation keys and provide a fallback locale.
- Add Persian translations for navigation, Dashboard, Inbox, Life Areas, item types/properties, dialogs, forms, Settings, editor commands, notifications, empty/error states and accessibility labels.
- Make RTL a layout-level behavior across sidebar, navigation, drawers, menus, dialogs, forms, tables, toolbars, icons, buttons, charts and input cursor behavior. Keep mixed Persian/English content readable with explicit directional isolation where needed.
- Bundle a properly licensed Persian font for offline PWA use and include it in the service-worker app shell and font license documentation. Do not add a font CDN dependency.
- Localize number formatting and date display using a documented locale/date strategy. Persian calendar support is a separate optional scope; do not silently change stored canonical dates from Gregorian values.
- Search, sorting, numeric input, keyboard shortcuts, selection/caret, URL/date parsing and copy/paste must continue to work for mixed Persian/English text.
- Keep storage dates and recurrence calculations independent from localized display formatting. Changing locale must not migrate or shift stored date values.

**Acceptance tests**

- Switch locale and verify all screens, dialogs, menus, editor commands and accessibility labels use the selected language.
- Verify complete RTL alignment and navigation at desktop and mobile widths.
- Test mixed-direction text, numbers, dates, search, sorting, caret movement, tables, lists and clipboard.
- Verify bundled font works offline and all font licensing is retained.

### Batch 27 — Embedded personal music player

**Priority:** low and optional. It remains behind core reliability, capture, recurrence and workspace organization.

**Purpose:** provide a personal local music player inside Life without interfering with reminders or adding a remote music service.

- Allow the user to import audio files they own or are authorized to use. Do not stream or fetch commercial music catalogs, scrape media sites or bundle copyrighted tracks.
- Provide a vinyl-record-inspired player interface with rotating disc artwork, track artwork/metadata where available, Play/Pause, Previous/Next, track selection, loop/repeat and volume.
- Support playlists, add/remove/reorder tracks, minimized and expanded player modes, and playback continuity during in-app navigation.
- Support offline playback for locally imported files. Respect browser autoplay/user-gesture requirements and provide clear import/storage errors.
- Keep playback entirely separate from `LIFE_SOUND` interface feedback and reminder/alarm audio. Never route player controls through reminder functions or let background music suppress an alarm.
- Store audio binaries in IndexedDB or another suitable binary-storage layer, not localStorage and not the normal workspace JSON. Define quotas, large-file handling, storage usage display, delete behavior, backup/restore and whether music syncs across devices before implementation. Default to local-only music storage.
- Make Dashboard/sidebar access optional and user-configurable. Ensure the application remains usable if the browser evicts media storage or an audio decoder cannot play a file.

**Acceptance tests**

- Import supported/unsupported files, create playlists, reorder tracks and delete a file.
- Test playback controls, volume, loop, navigation continuity, offline playback and user-gesture restrictions.
- Verify reminder alarm delivery remains independent and audible when the player is active where browser policies permit.
- Verify media binaries do not enter localStorage/workspace JSON/Arianet payload unless an explicitly approved later design changes that decision.

## 15. Deferred investigations — not scheduled

These ideas are recorded for future consideration only. They are **not** included in Batches 13–27 and must not be pulled into a batch by implication.

- **Whiteboard / knowledge canvas / Mind Palace (AFFiNE/Miro-like):** an infinite pan/zoom canvas with movable nodes/cards, arrows and links to canonical Life records. This is a substantial interaction subsystem; investigate only after a concrete use case and design scope are commissioned. Prefer linked canonical records over copied content.
- **Embedded websites/web applications:** iframe restrictions, cross-origin policy, third-party authentication/cookies and mobile behavior make this unreliable. Batch 17 includes external shortcuts only, not website embedding. Never attempt to bypass a site's security restrictions.
- **Multiple simultaneous document windows or split editing:** requires independent editor selection/state, unsaved draft lifecycle, autosave isolation and conflict prevention. It is not part of Batch 23.
- **Android home-screen capture widget:** previously discussed as a small native Android companion that would open the existing PWA capture flow and reuse canonical Inbox persistence. The user explicitly parked it for later; do not start it as part of Batch 13.
- **Desktop quick-capture widget:** consider only after the Inbox capture route is stable and the user reopens the request. It must reuse the canonical capture path, not a second database.
- **Rich-document image/embedded media support:** remains a separate editor expansion; Batch 23 covers document appearance and formatting controls, not arbitrary embedded media.

## 16. Cross-batch dependencies and implementation constraints

- Batch 13 establishes low-friction Inbox creation; Batch 14 standardizes completion, property controls, hierarchy and retention/archive semantics. Keep those changes compatible and avoid duplicate capture logic.
- Batch 14's Trash/Archive lifecycle must be understood by every later feature that lists records (Dashboard, Recent, Matrix, Habit, Insights and Calendar). A trashed item is not an active item; an archived item is retained but not part of normal active queues.
- Batch 15's stable dated occurrence history is a hard dependency for Batch 20. Do not implement Habit checkboxes against today's date field alone.
- Batch 16 review state feeds Batch 17 Dashboard attention. Agree the canonical review-state definition before implementing the attention count.
- Batch 17 is the navigation foundation for optional panels/tools, but it must not create duplicate app routes or per-feature navigation systems.
- Batch 21 tracker and mood structures should be designed before Batch 22 analytics. Avoid inventing a second event/history store.
- Pomodoro, trackers, mood, Matrix and music remain independent feature subsystems integrated into the existing application shell; do not force them into Goal/Project/Task/Reference types.
- For every persistent field or data structure, inspect and test `Model.fresh()`, `Model.validate()`, record/area creation, local persistence, JSON backup/restore, Arianet sync/merge, legacy defaults and older-client behavior. Preserve workspace schema v1 unless a migration is demonstrably required, explicitly designed and approved.
- Preserve local-first behavior: saving locally must not depend on network, weather, calendar provider or Arianet availability.
- For profile pictures, document headers, music and any other binary media, use a binary-safe storage layer such as IndexedDB. Never put large blobs in localStorage or casually embed them in synchronized workspace JSON. Define backup/restore and cross-device expectations first.
- External services require investigation of accessibility from the user's environment, privacy, authentication, CORS, rate limits, pricing, security and offline fallback. Never embed provider secrets in the static client.
- Reuse the existing `Model`, `RichDocument`, `LIFE_SOUND`, `LIFE_MOTION`, `LIFE_ICON_MOTION`, ReminderEngine, NotificationDelivery, Calendar projection, settings and persistence conventions when appropriate. No framework migration, multi-file rewrite or package/build system is implied.
- Group related changes into coherent testable releases, but do not bundle unrelated high-risk model migrations and external integrations merely to reduce release count.
- Clearly separate syntax/static tests, synthetic Model tests, simulated DOM/browser tests, real-browser interaction, installed-PWA/service-worker tests, live Arianet tests and physical PC/Android device tests. Never claim a class of test was run if it was not.

## 17. Regression checklist

This checklist is for behavior already delivered or architecture that must remain stable. Future agents should run the relevant subset for every release and expand it for changed systems.

### v1.21.2 / Batch 12 delivered behavior

- Native document scrolling works in normal and full-screen editor modes; wheel scrolling and native scrollbar interaction remain available.
- Entering edit mode preserves the clicked character and useful screen position; bullet/list deletion does not leave broken spacing.
- Properties can be accessed in view mode without making document text editable. Document save guards do not call form controls that are absent in view mode.
- Full-screen editor, dialog, mobile drawer and page navigation cooperate with Back; pending drafts are not silently lost.
- Clicking a Life Area label opens it; the adjacent chevron alone expands/collapses its nested navigation.
- Dashboard settings live in the main Settings destination; there is no separate Dashboard Customize button. Welcome visibility/reappearance, greeting position, dashboard panel ordering and visibility persist.
- Sidebar shows the application version. Main section subtitles are absent. Project progress is not shown when no applicable Tasks exist.
- Note/Notes are display labels for the existing `reference` type; stored identifiers remain unchanged.
- Completion animation reaches its final checked state and does not regress to the previously delayed/incomplete visual.

### v1.22.1 / Capture and classification refinement

- The capture bar and global Quick Capture use one compact title-first interface. The type menu is ordered Inbox, Goal, Project, Task and Notes. The optional Life Area, priority, date and date-kind fields have been removed from capture; normal item properties remain available after creation in the existing editor.
- Enter in the title field opens the type menu and focuses Inbox. Enter again creates Inbox; Arrow Up/Down moves through menu choices, Tab follows native focus order, and Escape closes the menu and restores title focus. Selecting any menu item creates that canonical type directly. Double-clicking the title field or Add item button creates Inbox immediately. Creation still uses `M.make()` and the existing local-first `change()` persistence path.
- Global Goals, Projects, Tasks and Notes navigation buttons are now explicit classification drop targets. Dragging an Inbox record onto one converts the same canonical record in place. Existing Life Area and area-specific category destinations remain available. No duplicate record or separate link object is created.
- Conversion preserves the existing record ID, title, notes, rich document, dates and general relationships; it applies the target type's valid initial status and retains the existing Task today-date default when no date exists. Unsupported destinations and unsafe structural conversions are rejected before mutation.
- App shell version and service-worker cache version are both `1.22.1`. Workspace schema remains v1; no storage-key, Arianet backend or sync-protocol changes.

### v1.22.0 / Batch 13 delivered behavior

- Inbox capture defaults to Inbox and can directly create Goal, Project, Task or Note; verify exactly one canonical record and the correct global/Life Area projection.
- Inbox capture and global Quick Capture share the same title/type/property field contract and creation function.
- Optional Life Area, priority and date/date-kind values survive `Model.validate()` and JSON export/restore. A Task captured without a date retains its existing today-date default.
- Native type selection works with keyboard arrows/Enter; title-field arrow keys continue to edit the caret rather than changing type.
- Inbox completion/reopen toggles `completedAt`, keeps `status: 'unclassified'`, and uses the same row completion control. Legacy schema-v1 records remain valid.
- Inbox pointer classification onto an area assigns its ID; classification onto a type category converts the existing record in place. Confirm stable ID, title/notes/document/dates/relatedIds preservation, valid hierarchy and no duplicate.
- Offline local capture must save before cloud queue activity; live Arianet sync and physical touch behavior remain separate device-side checks.

### Canonical data and storage invariants

- Exactly one canonical record exists for each item. Multiple views are projections, not copies.
- Inbox completion uses the existing `completedAt` timestamp while retaining `status: 'unclassified'`; `Model.open()` and row rendering interpret the timestamp as completion. This is intentionally compatible with older schema-v1 clients that only accept `unclassified` as an Inbox status.
- `areaIds`, `parentId` and `relatedIds` retain distinct meanings. Hierarchy remains cycle-safe and supports the currently allowed Goal/Project/Task/Reference combinations.
- Local saves work with no network. JSON export/restore preserves the current schema and optional properties.
- Arianet remains optional, RLS-protected, local-first and timestamp/tombstone merged. Do not claim real-time sync; current documented polling is periodic while the app is visible.
- Existing reminder definitions, browser alarms, NotificationDelivery and Web Push remain separate from Calendar display and Live Clock. Reminder timestamps are not event dates.
- Interface sounds remain centralized through `LIFE_SOUND`; general motion through `LIFE_MOTION`; icon micro-interactions through `LIFE_ICON_MOTION`. Respect device preferences and OS reduced-motion.
- Rich documents remain structured through `RichDocument` and native `contenteditable`. Preserve view/edit mode, autosave guards, tables, toggles, code blocks, lists, links, find/replace, clipboard safety and RTL list direction.
- Keep the current single-file vanilla PWA architecture, local bundled assets and manual GitHub Pages workflow unless an architectural change is explicitly approved.

### Required release checks

- Verify `LIFE_APP_VERSION` and service-worker `APP_VERSION` match for app-shell releases.
- Run syntax checks for all inline JavaScript blocks and `service-worker.js`; parse `manifest.webmanifest`, HTML and embedded CSS when applicable; check ZIP integrity.
- Run targeted model/validation/migration/merge tests for any data change, and editor or navigation interaction tests for relevant UI changes.
- Test responsive layouts and keyboard operation. Run actual browser/physical-device checks only when the environment/devices are available; clearly say when they were not.
- Test local persistence, backup/restore and Arianet behavior when affected. Never use real private workspace exports or credentials in the repository or test fixtures.
- Inspect the final packaged ZIP to confirm it contains the intended files and no private backups, credentials or unrelated artifacts.

## 18. Release history

The detailed history below follows the five-release rule. The five newest documented shipped releases in the supplied project record are retained in detail. Earlier milestones are intentionally condensed; durable technical behavior remains documented in the permanent sections above.

### v1.22.1 — Capture and classification refinement

- Restored the compact capture bar and replaced the properties-heavy capture form with an Inbox-first contextual type menu shared by the Dashboard/Inbox capture bar and global Quick Capture. Direct creation supports Goal, Project, Task and Notes without first creating an Inbox record. Enter twice creates Inbox; arrow navigation, Tab, Escape and double-click behavior are supported.
- Removed Life Area, priority and date assignment from capture. Those properties are assigned later through the existing record editor.
- Added global item-section drop targets for Inbox classification. Global and area-specific category drops convert the same record; Life Area-only drops continue to assign the area without changing type.
- No workspace schema, storage key, Arianet backend or sync protocol change. App and service-worker versions are aligned at 1.22.1. Verification: all eight inline JavaScript blocks and `service-worker.js` passed Node syntax checks; the HTML tokenized and both embedded CSS blocks parsed. Node VM tests executed the actual capture creator for Inbox, Goal, Project, Task and Reference, confirming one canonical record per selection; exercised menu open/close and Inbox-first focus; checked the compact markup has no optional-property controls; exercised the actual classification handler for all four global type destinations and area-only/area-specific drops, verifying ID, title, notes, rich document, dates and `relatedIds` preservation with no duplicate. A full browser interaction run was blocked by the environment's browser navigation policy, so real DOM focus/Tab behavior, viewport rendering, deployed PWA, live Arianet and physical-device checks remain outstanding.

### v1.22.0 — Batch 13 complete

- **Shared capture workflow:** Inbox capture and the global Quick Capture modal now use the same title-first fields and submit path. Inbox remains the default type; users can create Goal, Project, Task or Note directly without an intermediate Inbox record or duplicate. Optional capture properties include Life Area, priority and a date explicitly marked Scheduled or Deadline. Existing Task today-date defaults remain intact when no date is supplied.
- **Inbox completion:** added Inbox to the shared completion eligibility and row controls. Completion/reopening uses `completedAt` while leaving `status: 'unclassified'`; this avoids a new enum value that older v1.21.2 clients would reject. No schema version, storage key or Arianet backend change.
- **Classification:** added pointer-based Inbox drag classification to Life Areas and their visible Goals/Projects/Tasks/Notes destinations. Area drops assign `areaIds`; category drops convert the same record to the canonical destination type. IDs and record content/general relationships are retained; Task conversion without a date receives the established today-date default.
- **Persistence:** all capture and classification mutations use the existing `change()`/`persist()` path and its local-first cloud queue. No duplicate database or alternate persistence path.
- **Verification:** all eight inline scripts and the service worker passed Node syntax checks; manifest JSON and both CSS blocks parsed. Model tests covered legacy Inbox status, completedAt-based open state, validation, fresh Inbox appearance defaults, Task date defaults and stable-ID conversion. Headless Chromium interaction tests with an in-memory localStorage shim covered capture properties and Scheduled/Deadline distinction, direct creation of all four canonical types, global Quick Capture, complete/reopen, keyboard selector/title caret behavior, 390px layout without horizontal overflow, mouse area drop and category conversion with notes/rich-document/dates/relatedIds/ID/no-duplicate checks, plus a simulated touch-pointer long-press that opens the mobile destination drawer, completes an area drop and closes the drawer. Browser tests did not register the service worker or access a deployed origin. Live Arianet, offline/reconnect sync, physical Android/iOS touch and deployed PWA update behavior remain unverified.

### v1.21.2 — Batch 12 complete

This release consolidates the editor work and follow-up fixes, navigation refinements and Dashboard settings move.

- **Documents:** native scrolling replaces the custom drag track in normal and full-screen modes. Entering edit mode records the character offset and vertical position so the clicked text remains the editing target. The sticky toolbar moves when it would cover the target line. Empty bullet deletion keeps adjacent rows together. Properties are accessible in read-only view while document text stays read-only. The first date is editable there; multiple dates, reminders and recurrence continue to use the full editor. Completion checkmarks now reach their final drawn state.
- **Navigation:** Back navigates through full screen, dialogs/mobile drawer and visited pages; the editor checks pending changes before close. At the initial page browser/OS Back is allowed. Life Area label and chevron actions are separate. Sidebar version is visible; section subtitles are removed. Project progress is hidden when there are no applicable Tasks. `Reference`/`Info Vault` use Note/Notes display labels without changing stored type identifiers.
- **Dashboard:** Dashboard customization moved to Settings & backup → Dashboard. Panel visibility and order persist; Welcome stays above capture when enabled, and hiding it removes its space. Appearance still controls welcome cadence, typing and jingle. Reordering other panels preserves hidden positions. No workspace schema, storage key, sync protocol or audio asset changed.
- **Verification recorded in the supplied project notes:** Node syntax checks covered all eight inline scripts and the service worker. Synthetic DOM/history/storage tests covered Settings rendering, welcome timing, panel order, section navigation, property saves, progress display, caret offset, list deletion and preference round-trips. Actual browser startup was unavailable; physical Android, installed-PWA update behavior and live Arianet were not tested. Those limits must not be presented as passed tests.

### v1.20.4 — Settings rendering hotfix (user-confirmed)

- Fixed incorrect animated-icon state references in the Appearance settings renderer, which had caused that section to throw while constructing and become unavailable under the v1.20.3 per-section error isolation.
- Corrected the animated-icon expression preview caption selector so its description updates when the selected profile changes.
- Restored access to existing Appearance controls without intentionally resetting/migrating preferences: themes, accents, fonts, general motion, animated icons, interface sounds/volume and welcome preferences.
- Preserved path-scoped preference keys, workspace schema v1, Arianet sync, reminder alarms, sound assets and item-icon customization. Retained Subtle/Normal/Expressive animation profiles; older preferences without an expression field resolve to Subtle.
- The user reported testing and verifying this hotfix. Automated source/settings/profile and preference-preservation checks were recorded. Deployed PWA behavior and actual device localStorage were not independently inspected in this documentation update. No schema migration or external dependency was added.

### v1.20.3 — Settings navigation hotfix

- Added per-section render isolation for Appearance, item appearance, Data & privacy, Cloud synchronization, Reminders & alerts, Attention preferences, Dashboard and Archived records. A failing settings section is contained and logged rather than preventing the whole Settings page from rendering.
- Guarded the post-render `IconMotion.afterRender()` call so an optional animation error cannot abort navigation/render lifecycle.
- No workspace data, storage key, sync, reminder, icon-definition or preference migration was intended. App and service-worker versions were updated together.
- JavaScript/service-worker syntax, HTML, CSS, manifest and ZIP checks were recorded. Browser interaction could not run because Chromium navigation was blocked in the development environment; live Arianet, deployed PWA and physical-device behavior remained unverified.

### v1.20.2 — Animated icon expression controls

- Added device-local Subtle, Normal and Expressive animated-icon profiles. Normal scales movement/duration approximately 1.3×/1.25×; Expressive approximately 1.5×/1.5×. Subtle is the v1.20.1 baseline.
- Added profile preview and Replay. The expression is stored beside `enabled` in the path-scoped animated-icon preference; legacy `{enabled: boolean}` preferences resolve to Subtle.
- General motion, Animated icons enablement and OS reduced-motion continue to gate effects. Deletion animation is excluded from profile scaling.
- No workspace model/schema, icon catalog, backup, cloud payload, reminder, sound, font or external-service behavior changed. Static/synthetic checks were recorded; interactive browser rendering, live PWA, Arianet and physical-device behavior remained unverified.

### Earlier milestones — condensed

- **v1.20.1–v1.20.0:** refined semantic SVG interaction animations across the bundled icon set, preserved type/per-record icon appearance settings and checkbox behavior, and introduced the 65-icon catalog, device-local animated-icon preference and bundled Inter/Life Sans font choices.
- **v1.19.0–v1.19.1:** introduced the time-aware welcome message and refined it into a Dashboard visibility preference with configurable reappearance, typing and user-gesture-gated jingle behavior.
- **v1.18.0:** added nested toggle blocks, registry-driven slash commands, find/replace and structured RTL/LTR list direction in `RichDocument`.
- **v1.17.0–v1.15.0:** expanded the native rich editor with tables, code blocks, interactive document blocks, safe links and foundational formatting while retaining structured JSON and native `contenteditable`.
- **v1.14.1–v1.14.0:** introduced system-wide item icon defaults, per-record icon overrides and the view/edit/full-screen record experience.
- **v1.13.0–v1.11.0:** delivered safe-delete Undo and shared sorting, then hierarchical records, nested subtasks and universal mixed-type parent/child relationships.
- **v1.10.x–v1.6.x:** expanded date/recurrence handling, Calendar and Live Clock, reminders/Web Push, local-first persistence and optional Arianet cloud synchronization. Refer to the data-model, reminder, persistence and sync sections above for the enduring behavior and constraints.
- **v1.1.x–v1.5.x:** early personal workspace, Life Area and legacy desktop milestones. The current GitHub Pages repository does not include the historical Python/Windows desktop package; do not assume that old functionality is deployable from this PWA ZIP.

## 19. How a new AI agent should resume work

### Required handoff files

Provide the agent with:

1. The newest complete repository ZIP or access to the current repository contents.
2. `README.md`.
3. `docs/PROJECT_GUIDE.md` (this file).
4. `AGENTS.md`.

The source package establishes what is actually implemented. `AGENTS.md` establishes permanent engineering rules. This guide establishes product intent, canonical data behavior, limitations, roadmap detail and release history. The README is a concise orientation page only.

### Required agent workflow

1. Read `AGENTS.md`, `README.md` and this entire Project Guide before planning or editing.
2. Inspect the newest repository ZIP and actual source files. Confirm `LIFE_APP_VERSION`, service-worker `APP_VERSION`, repository file layout and any differences from this guide.
3. Identify the exact commissioned batch/scope. Roadmap approval is not implementation authorization. If the user commissioned Batch N, read the complete Batch N specification, acceptance tests and dependency notes—not only its title or the README summary.
4. Check whether any requested behavior already exists. Distinguish delivered functionality, known limitations, regression checks, active roadmap items and deferred investigations. Do not recreate delivered Batch 12 or Batch 13 behavior or pull deferred ideas into scope.
5. Trace the existing source implementation and data path before proposing changes. For persistent behavior, inspect validation, defaulting, save/load, export/restore, Arianet merge/tombstones and old-client compatibility.
6. Identify model/migration, sync, reminder, editor, responsive-layout, security and external-provider risks before coding. For a high-risk data change, provide a migration and rollback plan.
7. If the user asks for planning/approval first, present an implementation plan and wait. Otherwise implement only the commissioned scope; do not use a batch commission as permission for unrelated cleanup or framework changes.
8. Run relevant tests and report exactly what ran. Separate static/syntax checks, synthetic/model tests, browser tests, live Arianet tests, deployed PWA checks and physical-device checks. State what remains unverified.
9. Update `README.md` as a landing page and this Project Guide as the detailed project record. Add a full entry for the new release and enforce the five-release rule. Keep detailed batch specifications only in this guide.
10. Update `AGENTS.md` only if a permanent engineering rule or architectural guardrail changes. Do not duplicate this entire roadmap there.
11. Package only the files required for the release, preserving repository paths. Never include personal workspace exports, backups, credentials, tokens or private user data.

### Handoff prompt

> We are continuing development of the existing Life — Personal Workspace PWA. Read `AGENTS.md`, `README.md` and `docs/PROJECT_GUIDE.md` completely, then inspect the newest full repository source. Confirm the actual app and service-worker versions and report any difference from the guide. Treat source code as the authority for current implementation, `AGENTS.md` as the permanent engineering rules, and the Project Guide as the authority for product intent, architecture, known limitations and detailed roadmap. The current baseline is v1.22.1; Batch 13 and its v1.22.1 refinement are delivered; Batch 14 is next but is not commissioned until I explicitly request it. When I commission a batch, read its full specification, acceptance tests, dependencies and cross-batch rules. Do not implement other roadmap items, deferred ideas or unrelated refactors. Preserve the vanilla single-file PWA, canonical record model, local-first persistence, schema-v1 compatibility and optional Arianet sync unless I explicitly approve a change. Before changing persistent data, inspect validation, backups, merge/tombstones and older-client behavior. Test the commissioned scope, report exactly what was and was not tested, update the concise README and detailed Project Guide, retain detailed release notes for the latest five shipped releases, and condense older release entries to 2–4 line milestones while preserving permanent technical knowledge. Update `AGENTS.md` only when permanent engineering rules change. Never include private workspace data or credentials in the repository or handoff package.
