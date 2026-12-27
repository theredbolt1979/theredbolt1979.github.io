# Life --- Project Guide & AI Handoff

> **Living project document.** Give this file, `AGENTS.md`, and the
> latest complete application ZIP to a new AI agent to resume
> development. Update this document and `README.md` after each release;
> update `AGENTS.md` when permanent engineering rules change. This
> file's release history is the project's detailed changelog.

  ---------------------------------------------------------------------
  Field                              Current verified position
  ---------------------------------- ----------------------------------
  Application                        Life --- Personal Workspace

  Application version                **1.21.2**

  Documentation baseline             Initial consolidated guide for
                                     v1.6.0

  App type                           Static, vanilla
                                     HTML/CSS/JavaScript PWA

  Main entry/source                  `index.html`

  PWA worker                         `service-worker.js`

  Hosting workflow                   One existing GitHub Pages
                                     repository; manual uploads/commits

  Cloud backend                      Optional Arianet BaaS

  Workspace schema                   Version 1

  Runtime dependencies               No external JavaScript package/CDN
                                     in current release
  ---------------------------------------------------------------------

------------------------------------------------------------------------

## 1. Read this first

Life is an existing personal life-management application. Continue it
incrementally; do not rebuild it, split it into a framework, or replace
its storage model merely for stylistic reasons.

**Source authority:** the newest complete repository ZIP and actual
source files determine what is implemented. This guide records the
product intent, architecture and release behavior through v1.21.2. If a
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

## 2. Product overview

Life organizes a person's responsibilities and plans into a shared
workspace:

-   Dashboard, Inbox and Calendar.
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

## 3. Repository layout and actual source architecture

The current v1.20.3 repository retains this structure:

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

### 3.1 Main code regions in `index.html`

Approximate source organization in the current v1.20.3 file (line
numbers can change):

  ---------------------------------------------------------------------
  Region                             Responsibility
  ---------------------------------- ----------------------------------
  Document head and CSS              Global design tokens, panels,
                                     forms, layout and responsive
                                     styles

  `LIFE_APP_VERSION` marker          Current app version (`1.20.0`)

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

### 3.2 Important internal modules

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

### 3.3 Appearance preferences (v1.7.0)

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

### 3.4 Motion system (v1.7.1; timing refined in v1.7.1.1 and profiles added in v1.7.1.2; semantic SVG interactions added in v1.20.0, generalized in v1.20.1 and given expression controls in v1.20.2; settings hotfix in v1.20.3)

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

### 3.5 Interface sound system (v1.7.3)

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

## 4. Workspace data model

### 4.1 Top-level workspace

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

### 4.2 Life areas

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

### 4.3 Items and relationships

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

### 4.4 Record dates and recurrence --- v1.10.3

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

### 4.5 Rich documents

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

### 4.6 Unified list creation, filters and completion (v1.8.0)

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

### 4.7 Property controls, priority, repeat and links (v1.8.4)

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

### 4.8 Calendar views and live clock (v1.9.0--v1.9.1)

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

### 4.9 Record-editor save hotfix --- v1.10.4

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

### 4.10 Hierarchical records and nested subtasks --- v1.11.0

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

### 4.11 Collapsible subtasks and unified automatic progress --- v1.11.1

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

### 4.12 Universal item creation and flexible mixed-type hierarchy --- v1.12.0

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

### 4.13 Safe deletion, Undo and unified sorting --- v1.13.0

**Permanent record deletion** remains a confirmed operation. Before the
deletion mutation, Life captures an in-memory snapshot containing the
canonical record, its original `db.items` index, and the previous
`parentId` / `relatedIds` values of every record whose direct parent or
relationship link will be changed. The existing delete behavior is
preserved: direct children are promoted to the grandparent when the
relationship is valid, or become standalone; the deleted ID is removed
from other records' `relatedIds`; deeper descendants remain attached to
their direct parents. No cascade deletion is introduced.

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

### 4.14 Item viewing, full-screen and per-type appearance --- v1.14.0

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

### 4.15 Contextual per-record icon customization --- v1.14.1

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

## 5. Local persistence, backups and offline operation

### 5.1 Browser storage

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

### 5.2 Legacy desktop compatibility

`Model.load()` and `Model.save()` have a conditional branch when
`globalThis.LIFE_DESKTOP_TOKEN` exists, using a local `/api/state`
service. Reminder code also has conditional Windows desktop branches.
However, the supplied v1.6.1 GitHub Pages repository ZIP does **not**
contain the old Python service, Windows launchers, scheduled-task
installer or background agent. Treat these branches as legacy
compatibility hooks, not as a complete supported desktop package. Do not
tell the user that the current PWA repository contains or installs the
Windows background agent.

### 5.3 Service worker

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

## 6. Arianet cloud synchronization --- v1.6.1

Cloud sync is optional. The application saves locally first, then
synchronizes the workspace to one private Arianet row for the
authenticated user. The user has tested PC-to-phone and phone-to-PC
synchronization and reported that updates appeared within a few seconds
in their tests.

### 6.1 Arianet project configuration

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

### 6.2 Database table and RLS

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

### 6.3 Local cloud settings

The app stores per-browser configuration/session/sync state in local
storage using these keys:

-   `life.cloud.config.v1`
-   `life.cloud.session.v1`
-   `life.cloud.sync.v1@` + the workspace storage key

The publishable/anon key and auth session are local to each browser
profile. Configure each device separately. The sync state tracks the
user ID, last successful sync time, last local change time and last
remote row timestamp.

### 6.4 Sync triggers and timing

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

### 6.5 Merge and conflict behavior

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

### 6.6 Failure handling and inactivity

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

### 6.7 Storage and future attachments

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

## 7. Reminders, alarms and notifications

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

### 7.1 Server-side Web Push integration --- v1.10.0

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

## 8. PWA deployment and manual update workflow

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

## 9. Testing and release checklist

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

## 10. Security and privacy rules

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

## 11. Architectural decisions and guardrails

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
10. **Documentation stays lean:** this file remains the only living
    technical project guide and contains the release history. Update
    `README.md` alongside every release so its version and capability
    summary stay current. Do not create a new set of docs for every
    update.
11. **Flexible optional item hierarchy:** use `parentId` for any
    parent-child relationship among Goal, Project, Task and Reference
    (displayed as Info Vault in the type menu); keep `relatedIds` for
    general links; preserve one canonical record per item. Do not
    silently detach children when changing a parent type to
    Inbox/legacy; warn before a type change that invalidates structural
    relationships.

## 12. Known limitations at v1.14.1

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

## 13. Product direction, roadmap and future plans

### 13.1 Product direction and guiding principles

The user's confirmed direction is a **balanced personal workspace with a
productivity-first foundation and a long-term ambition to become a
central life hub**. Life is for private personal use. There are no
current plans to make it public, operate it as a multi-user SaaS
product, or support other users.

The product's primary purpose is to reduce friction and the need to
switch among separate applications. It should help the user stay on top
of responsibilities, plan and execute work, remember important
information, store useful knowledge, and gradually manage more areas of
personal life from one reliable place.

Prioritize: 1. **Convenience and usability:** frequent actions should be
quick, discoverable and consistent. 2. **Functionality and
reliability:** correct behavior, data preservation and offline
dependability outrank decorative polish. 3. **Personal organization and
memory:** Life should become a trusted place to capture, retrieve,
connect and review information. 4. **Coherent user experience:** visual
quality, animation and sound should make the application pleasant, but
must support utility. 5. **Gradual expansion:** add capabilities in
coherent stages without creating an unmaintainable collection of
unrelated widgets.

Continue the existing local-first, single-user product. Do not introduce
multi-user roles, public sharing, accounts for other people or SaaS
infrastructure unless the user explicitly changes direction. Prefer
browser-native capabilities and bundled resources. External providers
require investigation of availability from the user's environment,
privacy, cost, authentication, CORS, rate limits and offline fallback
before selection.

### 13.2 Roadmap status and commissioning rules

This roadmap is the approved planning baseline following the user's
reprioritization approval. It is **not blanket authorization to
implement every batch**. The user must explicitly commission a batch or
a clearly scoped part before development begins. Do not automatically
start the next batch merely because it appears first.

The current source is **v1.21.2**. Batches 1–12 are delivered. Batch 13 is next. The earlier roadmap is superseded. Music is now Batch 27, a low-priority optional feature.

The order is a recommended priority sequence, not a promise that every
future feature will be built. Closely related work may be grouped into
one release when it reduces integration overhead without making testing
unwieldy. Do not combine unrelated high-risk model changes, external
integrations and major UI subsystems merely to reduce release count.

### 13.3 Existing roadmap --- completed work

  -----------------------------------------------------------------------
  Batch                   Scope                   Status
  ----------------------- ----------------------- -----------------------
  **1 --- Quick fixes**   Fix same-time Live      **Completed ---
                          Clock overlap; restore  v1.10.1**
                          mobile Task Delete      
                          action.                 

  **2 --- Manual          Drag-and-drop ordering  **Completed ---
  arrangement**           for Life Areas and      v1.10.2**
                          dashboard panels.       
                          Dashboard resizing      
                          deferred.               

  **3 --- Date/time       Unified Dates entries   **Completed ---
  experience**            and deadline flags;     v1.10.3; hotfix
                          desktop time choices    v1.10.4**
                          and no-specific-time    
                          option.                 

  **4 --- Hierarchical    Goal/Project/Task       **Completed ---
  architecture**          hierarchy, unlimited    v1.11.0, v1.11.1,
                          nested subtasks,        v1.12.0; hotfix
                          independent completion, v1.12.1**
                          collapsible mixed-type  
                          trees, automatic        
                          progress, universal Add 
                          item bar and any-to-any 
                          nesting among supported 
                          record types.           

  **5 --- Safe deletion** Undo after permanent    **Completed ---
                          record deletion;        v1.13.0**
                          restore nested          
                          hierarchy,              
                          relationships and       
                          original position;      
                          warning sound before    
                          destructive             
                          confirmations.          

  **6 --- Unified         Shared sorting for      **Completed ---
  sorting**               Tasks, Projects, Goals  v1.13.0**
                          and Info Vault, with    
                          persistent per-type     
                          preferences.            

  **7 --- Item viewing    Existing items open     **Completed ---
  experience**            read-only; explicit     v1.14.0**
                          Edit path and           
                          full-screen             
                          viewing/writing; new    
                          items open in edit      
                          mode.                   

  **8 --- Rich text       Links/formatting,       **Completed through
  editor**                interactive lists,      v1.18.0; further
                          quotes,                 extensions deferred**
                          highlights/dividers,    
                          tables/code blocks,     
                          nested toggles,         
                          slash-command           
                          insertion, find/replace 
                          and RTL list alignment. 
                          Image/embedded-media    
                          support remains         
                          deferred.               

  **9 --- Item            System-wide defaults    **Completed ---
  appearance**            for Task, Project,      v1.14.0; UX redesign
                          Goal, Reference and     v1.14.1**
                          Inbox; per-record       
                          icon/color overrides,   
                          searchable picker,      
                          preset/custom colors,   
                          remove/reset and        
                          optional checkbox       
                          visibility.             

  **10 --- Welcome        Time-aware greeting,    **Completed ---
  experience**            configurable            v1.19.0; dashboard
                          reappearance interval,  refinement v1.19.1**
                          optional typing and     
                          jingle via              
                          `LIFE_SOUND`; greeting  
                          replaces the old        
                          Dashboard hero and      
                          visibility is           
                          controlled through      
                          Dashboard               
                          customization.          

  **11 --- Visual and     Expanded SVG icon       **Completed ---
  typography              catalogue, reusable     v1.20.0; refinements
  refinements**           icon interactions,      v1.20.1--v1.20.3;
                          smoother                settings hotfix v1.20.4
                          completion/reopen,      verified by user**
                          device-local            
                          animated-icons          
                          preference, three       
                          expression profiles and 
                          bundled offline font    
                          choices.                
  -----------------------------------------------------------------------

### 13.4 Approved reprioritized roadmap

#### P0 --- Essential corrections and usability

##### Batch 12 --- Core usability and maintenance (delivered in v1.21.2)

**Purpose:** remove everyday friction and fix regressions in existing
workflows before adding major subsystems.

**Document editor** - Fix manual scrollbar dragging with the left mouse
button; mouse-wheel scrolling already works. - Preserve the clicked character and its screen position when entering edit mode. Keep bullet spacing even after deletion. - Make Clear formatting remove block formatting (H1/H2/H3
and similar) as well as inline formatting and links. - Fix H3 increasing
font size when applied repeatedly; inspect heading conversion and
selection behavior. - Keep Properties accessible in read-only view. -
Smooth the task completion animation, particularly its delayed final
stage.

**Navigation and interface** - Fix Android Back so it uses in-app
navigation history before allowing the app to close. - Make clicking a
Life Area in the sidebar independent of expanding/collapsing its nested
navigation section. - Remove unnecessary subtitles throughout Life Areas
and main sections. - Remove the Project sorting dropdown from Tasks
overview after verifying it is redundant and not relied upon
elsewhere. - Hide "Project progress: No tasks yet" when no applicable
Tasks exist. - Rename visible "Reference" to "Note" and "Info Vault" to
"Notes", retaining internal identifiers and stored type values. -
Display the application version in the top corner of the sidebar Life
identity/icon area.

**Dashboard settings** - Move Dashboard customization controls into the
main Settings destination. - Remove the separate Customize button from
the Dashboard. - Preserve existing dashboard visibility and ordering
preferences. - Fix the welcome message visibility bug: when enabled in
Dashboard settings, it must appear when its configured interval is
due. - Verify that hiding/showing the welcome area does not disturb the
order or layout of other dashboard panels.

**Acceptance expectations:** reproduce each reported issue on the
current source before fixing it; verify desktop and Android behavior
where applicable; confirm no preference/data loss and no regression to
the v1.20.4 settings system.

##### Batch 13 --- Inbox and capture workflow

**Purpose:** make Inbox the fastest place to capture information and
turn it into actionable records.

-   Reduce the number of clicks required to assign properties to an
    Inbox item.
-   Make common property assignment available directly during Inbox
    processing.
-   Allow Inbox items to be completed using the same per-item completion
    enable/disable mechanism as other applicable records.
-   Ensure completion/reopening is consistent and does not create
    duplicate records.
-   Preserve conversion/organization into existing Goals, Projects,
    Tasks and Notes.
-   Keep capture lightweight: users should be able to capture first and
    organize later.

**Design direction:** capture quickly → assign properties easily →
organize/link → complete or process. Do not turn Inbox into a
complicated separate editor or duplicate the canonical record model.

##### Batch 14 --- Item management and hierarchy

**Purpose:** make completion, visibility, relationships and properties
consistent at the individual-record level.

**Individual completion** - Give each applicable individual record an
independent completion-enabled setting. - Distinguish disabling
completion from merely hiding the checkbox. - When completion is
disabled, show neither a checkbox nor a Complete/Reopen action. -
Disabled-completion items must not accidentally contribute to
completed-item progress. - Preserve existing completion data safely and
remain compatible with type-level checkbox preferences. - Apply the same
mechanism to Inbox items where appropriate.

**Hide completed** - Add a hide-completed preference across applicable
Tasks, Projects, Goals, Notes, Life Area views and dashboard lists. -
Hiding must never delete, archive, unlink or mutate a record. - Define
sensible defaults and preserve the user's chosen visibility preference.

**Hierarchy** - Display clickable child-item icons and names near the
top of the parent document when children exist. - Allow detaching a
child from its parent without deleting either record. - Preserve
unrelated relationships, Life Area associations, record content and
descendants. - Confirm progress calculations remain correct after
detaching or reparenting.

**Unified Properties popup** - Consolidate the existing separate
property buttons into one organized Properties window. - Include Status,
Priority, Dates/deadlines, Recurrence, Reminders, Links/relationships
and the individual completion setting. - Reuse existing property logic
and validation rather than duplicating business rules. - Keep the popup
usable on mobile and keyboard accessible.

**Risk:** model-sensitive. Inspect `Model.validate()`, relationship
indexes, progress derivation, autosave and legacy defaults before
changing persistent data.

##### Batch 15 --- Recurrence and scheduling overhaul

**Purpose:** make recurring work behave like dated occurrences while
retaining one canonical recurring record.

**Desired recurring Task lifecycle** 1. A recurring Task becomes visible
when its occurrence is relevant. 2. Completing it marks that dated
occurrence as completed. 3. The completed occurrence remains
identifiable in history. 4. The next occurrence does not immediately
appear as another active Task. 5. The next occurrence appears when its
scheduled date approaches. 6. The system retains the recurrence
definition without asking the user to recreate the Task.

The current application advances the same canonical record using
due/review dates. The proposed experience requires explicit occurrence
history. Investigate and document the safest data model before
implementation.

Prefer one canonical recurring Task plus dated occurrence
records/history rather than permanently duplicating a new Task for every
recurrence. Define: - Completed occurrence history and stable
identity. - Next occurrence date and recurrence calculation. - When
upcoming occurrences become visible. - Whether missed occurrences remain
incomplete, can be skipped or are marked missed. - Rescheduling and skip
behavior. - Timezone and date-only semantics. - Reminder and Calendar
integration. - Migration/default behavior for existing recurring
records. - Export/restore and Arianet merge compatibility.

**Custom weekly recurrence** - In addition to existing daily, weekly and
monthly recurrence, allow any combination of weekdays. - Provide a clear
seven-day selector. - Example: Saturday, Sunday, Wednesday and Friday
selected; other days unselected. - Calculate the next matching date
correctly across week/month/year boundaries and timezone changes. -
Preserve all existing recurrence definitions and legacy defaults.

**Dependency:** this batch must precede Batch 20 (Habit tracker). The
habit tracker requires reliable dated occurrence history.

##### Batch 16 --- Life Area organization and review

**Purpose:** make Life Areas easier to browse, sort and review.

**Views** - Switch between grid and list views. - Persist the selected
view. - Use responsive layouts appropriate to desktop and mobile.

**Sorting/filtering** - Preserve manual/original ordering. - Add useful
options such as alphabetical, recently updated and
attention/activity-based sorting where meaningful. - Add relevant
filters without duplicating existing global item sorting. - Keep current
order recoverable.

**Appearance** - Allow optional individual Life Area background
colors. - Preserve existing icons and colors. - Keep visual
differentiation restrained and readable.

**Review system** - Restore or redesign Life Area review indicators. -
When a meaningful item within an area changes, mark that area's review
as due/outstanding. - Show attention in the Dashboard where useful. -
Reviewing an area records the review date and clears its outstanding
state. - Do not reset review state for trivial interactions such as
opening an item. - Define what constitutes a meaningful update and avoid
noisy counters.

#### P1 --- Core productivity and workspace organization

##### Batch 17 --- Navigation, dashboard and workspace customization

**Sidebar** - Toggle individual sections and Life Areas on/off. -
Reorder visible sections where appropriate. - Restore defaults. -
Persist preferences. - Preserve each Life Area's independent expansion
state.

**Navigation** - Add Back and Forward controls. - Track the user's
navigation path step by step. - Preserve relevant page context, selected
record and filters where feasible. - Integrate browser History
API/popstate so Android Back navigates within Life before exiting. -
Avoid duplicate or stale history entries from ordinary renders.

**Third-party app launcher** - Provide a lightweight shortcut launcher
for external websites/apps. - Each shortcut has a name, icon and URL. -
Support common portals/services (for example university portal, email,
Drive or calendar). - Open externally using normal browser navigation;
do not embed the target website. - Do not store credentials.

**Dashboard customization** - Improve panel visibility and ordering. -
Add optional preset dashboard appearances, including seasonal/holiday
styles. - Keep functional customization ahead of decorative themes. -
Keep the welcome message integrated with the normal dashboard
visibility/reappearance behavior.

##### Batch 18 --- Work and University workspace

**Purpose:** provide a dedicated structure for education and
professional responsibilities by leveraging existing Life records rather
than creating a parallel item system.

Proposed University Life Area template: - University is a Life Area. -
Subjects can be represented by Projects or Goals. - Assignments and
exams are Tasks with due dates/reminders. - Professors, course details
and reference material are Notes. - Lecture notes are rich documents
attached to Notes or relevant records. - Study plans are Projects with
nested Tasks.

Potential subject information: subject name, professor, course code,
term/semester, assignments, exams, lecture notes, study projects and
important dates.

Investigate whether optional custom properties are required for
professor names, course codes, grading details or semester metadata. Do
not introduce a new core item type just to accommodate university
organization. Make the template editable and reusable for work projects,
clients and other professional responsibilities.

##### Batch 19 --- Productivity tools

**Pomodoro/focus timer** - Configurable work sessions, short breaks and
long breaks. - Countdown, pause, resume and reset. - Optional completion
notification/sound. - Accessible from Dashboard and/or sidebar. -
User-toggleable visibility. - Continues accurately through navigation
and browser background-tab throttling; use timestamps rather than
assuming interval callbacks fire on time. - Optionally associate a focus
session with an existing Task. - Keep timer state independent of
reminder alarm scheduling.

**Eisenhower Matrix** - Four quadrants: urgent/important, not
urgent/important, urgent/not important, neither. - Add/link existing
canonical records rather than creating duplicate Tasks. - Move records
between quadrants. - Persist quadrant assignments. - Link directly to
original records. - Optional Dashboard/sidebar panel. - Define behavior
when an item is deleted, archived or completed.

##### Batch 20 --- Habit tracker

**Purpose:** make recurring personal behaviors visible and easy to track
without creating duplicate Tasks.

-   Create habits with a name and icon.
-   Link a habit to an existing repeating Task (for example, "Go to
    gym").
-   Show prominent Dashboard checkboxes.
-   Provide weekly, monthly and yearly views.
-   Show dated completion history, consistency and useful progress
    indicators.
-   Support multiple habits and optional Dashboard visibility.
-   Preserve historical completion when a recurrence definition changes.

**Critical architecture rule:** a habit is not another Task. The linked
Task remains canonical; the habit tracker displays its dated occurrence
history and completion status. Do not create a second independently
completable Task or conflicting completion state.

**Dependency:** Batch 15 recurrence/occurrence history must be designed
and implemented first.

##### Batch 21 --- Personal tracker builder and mood diary

**Custom trackers** - Let the user create trackers for measurable values
such as weight, expenses, body measurements, savings, reading time,
water intake or exercise duration. - Custom name, icon/color and unit. -
Manually add dated values. - View and edit historical entries. -
Automatically update a line graph when entries change. - Delete
individual entries with appropriate confirmation. - Provide useful
weekly/monthly/yearly time ranges. - Make each tracker optionally
accessible from Dashboard/sidebar.

Use native SVG or another lightweight browser-native chart approach
where practical. Define numeric/date validation and units. Do not misuse
Tasks to store measurements.

**Mood diary** - Daily emoji mood selector. - Optional written notes. -
Historical calendar/list view. - Useful mood trends over time. -
Optional dedicated Dashboard panel. - Keep mood entries independent from
Tasks and numeric tracker measurements.

##### Batch 22 --- Personal statistics and insights

**Purpose:** show useful information that helps the user understand and
improve personal organization.

Potential metrics: - App visits and visit frequency. - Most/least
interacted-with records. - Most/least visited Life Areas. - Completed
Tasks and habits. - Daily/weekly/monthly productivity summaries. -
Activity by Life Area. - Task completion trends. - Personal tracker
trends.

Prioritize actionable insights (for example, Life Areas that have been
neglected) over vanity metrics (for example, raw click counts). Derive
data from canonical records wherever possible. Define any event
collection, retention and privacy behavior before adding tracking. Keep
analytics private and local-first.

**Dependencies:** use Batch 20 habit history and Batch 21 tracker data
where applicable; do not build a competing history/event store.

##### Batch 23 --- Document and personal workspace customization

**Document appearance** - Preset page backgrounds. - Optional header
image/style. - Larger document icon. - Optional background colors. -
Preserve readable contrast and accessibility. - Preserve the existing
`RichDocument` schema and content.

**Formatting interaction** - Offer a switch between the existing
word-processor-style toolbar and a slash/command-oriented formatting
interaction. - Both interaction modes must invoke the same existing
`RichDocument` commands and produce the same document structure. -
Preserve existing slash commands and keyboard behavior.

**Profile** - Personal profile panel in Settings. - Display name. -
Optional profile picture and other user-controlled personal
information. - Keep profile information private and local-first unless a
specific sync requirement is approved.

**Visual presets** - Optional dashboard styles and seasonal
appearances. - Do not let cosmetic settings override readability,
accessibility or core productivity.

#### P2/P3 --- External integrations and optional expansion

##### Batch 24 --- Weather integration

-   Choose a city.
-   Display current/recent weather in a toggleable Dashboard widget.
-   Configurable temperature units and refresh behavior.
-   Show last-updated timestamp.
-   Provide loading, error and offline states.
-   Prefer a documented weather API over scraping arbitrary weather
    websites.
-   Investigate provider accessibility, CORS, authentication, rate
    limits, privacy and cost before selection.
-   Do not embed API secrets in static client code.

##### Batch 25 --- Automatic calendar integration

-   Investigate and implement a carefully scoped calendar provider
    connection.
-   Google Calendar is a candidate, not a fixed provider decision.
-   Begin with a clearly defined one-way import or export direction
    before two-way synchronization.
-   Design OAuth and token handling securely.
-   Handle duplicates, timezones, conflicts, offline edits and deletion
    semantics.
-   Integrate with Life's existing canonical records and calendar
    projections.
-   Do not create uncontrolled duplicate events.
-   Never put provider secrets in the static GitHub Pages client;
    determine whether a secure backend is required.

##### Batch 26 --- Farsi localization

-   Establish proper localization infrastructure and Persian
    translations.
-   Complete RTL behavior across navigation, dialogs, forms, editor,
    menus, icons and mixed-direction text.
-   Bundle an appropriate Persian font for offline use.
-   Localize numbers and dates.
-   Test search, sorting, input cursor behavior and mixed
    Persian/English content.
-   Persian calendar support may be scoped as a separate stage.
-   Existing paragraph/list RTL support is not equivalent to full
    application localization.

##### Batch 27 --- Embedded personal music player

**Low priority and optional.** This feature was deliberately moved from
the former Batch 12 position because productivity, recurrence and
organization improvements are more important.

Proposed functionality: - Import user-provided local audio files. -
Rotating vinyl-disc interface and album artwork. - Playlist
creation/management. - Play/pause, next/previous, track selection,
looping and volume. - Minimized and expanded modes. - Persistent
playback during in-app navigation. - Offline playback. - Optional
Dashboard/sidebar access.

Use IndexedDB or an appropriate binary-storage strategy. Define storage
limits, backup/restore behavior and whether music files sync between
devices before implementation. Keep playback independent from
`LIFE_SOUND` and reminder alarms. Respect autoplay/user-gesture
restrictions. Do not allow the player to interfere with reminder
delivery or alarms.

### 13.5 Bug-fix backlog and regression checks

These are reported issues to reproduce and verify against the current
source before changing code. Group related fixes into a maintenance
release when commissioned.

-   Verify native scrollbar dragging in normal and full-screen modes.
-   Clicking text to edit must preserve the character and reading position.
-   Clear formatting must remove H1/H2/H3 and other applicable
    formatting, not only links/inline marks.
-   Repeated H3 application can unexpectedly increase font size.
-   Android Back should navigate within Life before exiting; coordinate
    with Batch 17.
-   Rename visible "Reference" to "Note" and "Info Vault" to "Notes"
    while preserving internal identifiers and stored values.
-   Verify reported RTL bullet/numbered-list behavior. v1.18.0 notes
    record an RTL/LTR list fix; reproduce on the current build before
    assuming it is absent.
-   Hide "Project progress: No tasks yet" when a Project has no
    applicable Tasks.
-   Remove the Project sorting dropdown from Tasks overview if source
    inspection confirms it is unnecessary.
-   Properties must be accessible without editing text.
-   Smooth the task completion animation's delayed final stage.
-   Sidebar click on a Life Area must not also toggle its nested section
    unintentionally.
-   Remove unnecessary Life Area/section subtitles.
-   Show the current app version in the sidebar Life identity/icon area.
-   Dashboard Customize controls move to Settings; remove the Dashboard
    button while preserving preferences.
-   Fix the welcome message visibility bug and test
    visibility/reappearance persistence.

### 13.6 Deferred ideas --- recorded, not scheduled

The user explicitly wants these preserved for future consideration but
**not included in the active implementation sequence**. Do not implement
them or treat them as committed roadmap work without a new explicit
request.

-   **Whiteboard-style knowledge canvas (AFFiNE/Miro-like):** an
    infinite canvas with movable cards, connected arrows, pan/zoom and
    links to Life records. This is a substantial independent interaction
    subsystem. If revisited, prefer nodes linked to canonical Life
    records rather than duplicate content.
-   **Embedded websites/web applications:** technically constrained by
    iframe restrictions, authentication/cookie behavior, cross-origin
    policies and mobile compatibility. Reconsider only for a clear use
    case; never bypass website security controls.
-   **Multiple simultaneous document windows / split workspace:**
    requires independent editor state, dirty-draft handling, autosave
    and conflict prevention. Not planned; reconsider only if a simpler
    tabbed workflow becomes a clear need.

These are distinct from the planned document/profile customization in
Batch 23 and must not be pulled into it by implication.

### 13.7 Cross-batch dependencies and implementation guidance

-   Complete and validate Batch 13 before building systems that depend
    on item completion, visibility or hierarchy behavior.
-   Establish Batch 14 navigation foundations before adding many
    optional dashboard/sidebar destinations and persistent tools.
-   Batch 15 recurrence semantics and dated occurrence history must
    precede Batch 20 habit tracking.
-   Design Batch 21 tracker/mood structures before deriving analytics in
    Batch 22; avoid a competing event/history system.
-   Treat timer, trackers and music as independent subsystems integrated
    into the existing application shell. Do not force them into
    Goal/Project/Task/Reference types.
-   For every new persistent field/data structure, assess
    `Model.fresh()`, `Model.validate()`, local persistence, JSON
    export/restore, Arianet synchronization/merge, legacy defaults and
    older-client compatibility. Preserve workspace schema v1 unless a
    migration is demonstrably necessary, explicitly designed and
    approved.
-   For local media (music, profile pictures, document images), use
    storage designed for binary data such as IndexedDB; do not put large
    blobs in `localStorage` or casually embed them in synchronized
    workspace JSON. Specify backup/restore and cross-device expectations
    first.
-   Keep new dashboard/sidebar panels optional and user-toggleable where
    requested. Do not clutter the default workspace.
-   External services require investigation of availability from the
    user's environment, privacy, authentication, CORS, rate limits,
    cost, security and offline fallback. Never embed API secrets in the
    static GitHub Pages client.
-   Reuse native browser APIs and existing shared `LIFE_SOUND`,
    `LIFE_MOTION`, `Model`, `RichDocument`, rendering and persistence
    patterns where appropriate. No framework migration or architectural
    rewrite is implied.
-   Group related changes into testable releases. Do not bundle
    unrelated high-risk model changes, external integrations and major
    UI subsystems simply to reduce release count.
-   Every release must clearly distinguish automated/synthetic tests
    from real-browser, deployed-PWA, live Arianet and physical-device
    tests. Never claim a test was run if it was not.

### 13.8 Separate infrastructure candidates

These remain candidates, not approved work: 1. Improve Arianet
wake/retry behavior, including respectful `Retry-After` handling, only
after verifying current provider behavior. 2. Add optional private file
attachments using Arianet Storage (images/PDFs), with file metadata
references and upload/download progress. 3. Consider Arianet Realtime or
another lightweight sync improvement only if the existing polling model
proves inadequate and the service is accessible to the user. 4. Add
focused automated regression checks only where they materially reduce
risk; avoid a large tooling migration for its own sake.

**Web Push remains complete and should stay untouched.** Do not rebuild
its SQL Cron, dispatcher, webhook, Function or VAPID setup as part of
unrelated product work. Only make an app-side compatibility change if a
future feature demonstrably requires it and the user approves that
scope.

### 13.9 Next-step commissioning

Batch 13 is next and requires a separate request.

## 14. Release history

## v1.21.2 — Batch 12 complete

This release combines the v1.21.0 editor work, two follow-up editor fixes, navigation and Dashboard settings. Next candidate is Batch 13 (Inbox and capture), pending a separate request.

- **Documents.** Native scrolling replaces the custom drag track in both window sizes. Clicking a line records its character offset and vertical position before rebuilding the editor. The sticky toolbar moves out of the way if it covers that line. Empty bullet deletion keeps neighboring rows together. View-mode Properties can update metadata while the text stays read-only. The first date is editable there. Use the full editor for multiple dates, reminders and repeats. The earlier heading toggle and Clear commands remain available. Completion checkmarks now draw through the end of the animation.
- **Navigation.** Browser Back steps through full screen, the dialog or mobile drawer, then visited pages. The editor checks pending changes before closing. At the initial page the browser or OS handles Back. The Life Area name opens the page and the chevron alone expands it. The sidebar shows the release number. Main section headings omit subtitles. Tasks retains area filtering and shared sorting. Projects without tasks omit empty progress. Note and Notes are display names for the existing `reference` type.
- **Dashboard.** Settings & backup → Dashboard controls visibility and panel order. Drag a grip or use its arrow keys. The greeting stays above capture whenever enabled. Appearance controls how often typing and the jingle replay. Hiding the greeting removes its space. Reordering other panels preserves hidden positions. No workspace schema, storage key, sync protocol or audio asset changes.
- **Verification.** Node syntax checks covered all eight inline scripts and the service worker. Synthetic tests with simulated DOM, history and storage covered Settings rendering, welcome timing, panel order, section navigation, property saves, project progress, caret offset compensation in both modes, empty list deletion and preference round trips. These checks do not measure actual browser layout. Browser startup was unavailable. Physical Android, installed PWA updates and live Arianet were not tested.
- **Device checks.** Drag the scrollbar in both modes, scroll by wheel, click midway through a wrapped or bold sentence and type. Check the character and screen position. Remove a middle bullet, save and reopen. Check Android Back with a document, drawer and multiple pages. Change panel order, toggle Welcome, reload and verify that appearance, sound and icon settings persist.



## v1.20.4 --- Settings rendering hotfix (user-confirmed)

-   Fixed the Appearance settings renderer's incorrect animated-icon
    state variable references, which caused the Appearance section to
    throw during construction and become unavailable under the v1.20.3
    per-section error isolation.
-   Corrected the animated-icon expression preview caption selector so
    its description updates when the selected profile changes.
-   Restored access to the existing Appearance controls without
    intentionally resetting or migrating existing preferences: themes,
    accents, fonts, general motion, animated icons, interface
    sounds/volume and welcome preferences.
-   Preserved the existing path-scoped preference keys, workspace schema
    v1, Arianet synchronization, reminder alarms, sound assets and item
    icon customization.
-   Added/retained the three animated SVG expression profiles: Subtle
    (v1.20.1 baseline), Normal (approximately 1.3× movement and 1.25×
    duration) and Expressive (approximately 1.5× movement and 1.5×
    duration). Legacy preference objects without an expression continue
    to resolve to Subtle.
-   The user reported testing and verifying the v1.20.4 hotfix.
    Automated validation was reported for JavaScript, service worker,
    settings renderer, expression profiles, preference-key preservation,
    HTML/CSS/manifest and ZIP integrity. Actual device localStorage
    contents and deployed PWA behavior were not independently inspected
    in this documentation update.
-   No workspace schema migration or external dependency was introduced.

This history is reconstructed from the available source archives,
release notes and project conversation. Where a feature detail is not
preserved, do not invent it. The current documented application baseline
is v1.21.2; consult the release history below and inspect the supplied
current source package before implementation.

  ---------------------------------------------------------------------------
  Version                         Recorded changes
  ------------------------------- -------------------------------------------
  **v1.1.3**                      Added the legacy Windows background
                                  notification agent, per-user startup
                                  scheduling and related controls. This
                                  belongs to the earlier desktop package, not
                                  the current GitHub Pages ZIP.

  **v1.2.0**                      Introduced life-area hierarchy and emoji
                                  customization; per-area
                                  Goals/Projects/Tasks/Info Vault views; safe
                                  area deletion/reassignment; canonical area
                                  records and contextual navigation.

  **v1.2.1**                      Moved Recurring activities into a tab in
                                  Tasks; retired standalone
                                  Responsibilities/Commitments and Reviews UI
                                  while preserving legacy data; introduced
                                  temporary pinned-area behavior.

  **v1.2.2**                      Removed pin/unpin and made the sidebar
                                  render every area from canonical
                                  `db.areas`; preserved expansion preferences
                                  and legacy data compatibility.

  **v1.2.3**                      Fixed sidebar life-area visibility/shrink
                                  behavior on short or scaled viewports;
                                  improved legacy Windows
                                  launcher/background-agent version and path
                                  checks.

  **v1.3.0**                      Added the universal rich-document editor
                                  with structured JSON, basic formatting,
                                  headings, lists, undo/redo and autosave.
                                  Implemented with native `contenteditable`,
                                  not the Tiptap package.

  **v1.3.1**                      Added quick item-property chips and
                                  contextual popovers for type, status,
                                  dates, task priority and reminders while
                                  retaining the document editor.

  **v1.4.0**                      Established the installable mobile PWA
                                  foundation using the same app; added
                                  versioned service-worker shell caching and
                                  safe update prompting.

  **v1.4.1**                      Added task repeat schedules
                                  (daily/weekly/monthly/custom), moved
                                  Recurring activities into the task filter
                                  row, and improved root/subpath PWA asset,
                                  cache and browser-storage isolation.

  **v1.5.0**                      Added browser alarm dialog for due
                                  reminders, repeating tone until OK
                                  acknowledgement, reminder history and
                                  best-effort system notifications.
                                  Closed-browser delivery remained out of
                                  scope.

  **v1.5.1**                      Newly created tasks without an explicit
                                  date receive today's local date as
                                  Scheduled work; explicit dates and existing
                                  tasks remain unchanged.

  **v1.5.2**                      Redesigned Life Area overview into four
                                  collapsible pillars and enabled direct
                                  status changes from the overview.

  **v1.5.2.1**                    Hotfix removed pillar descriptions, Mark
                                  reviewed UI and linked-record total while
                                  preserving underlying records/metadata.

  **v1.5.2.2**                    Fixed malformed HTML attribute that broke
                                  the Life Area layout; stabilized
                                  four-column placement, fixed-height
                                  expanded panels and responsive column
                                  behavior.

  **v1.6.0**                      Added optional Arianet email/password
                                  authentication and local-first cross-device
                                  workspace sync through
                                  `public.life_workspaces.workspace_data`
                                  JSONB. Added sync merge/deletion tracking
                                  and per-device cloud setup.

  **Documentation foundation**    Added this consolidated project guide and
                                  permanent AI instructions. No application
                                  behavior or workspace data changed.

  **v1.6.1**                      Rearranged sidebar navigation: moved Manage
                                  life areas beside the My Life Areas
                                  heading, added a persisted whole-list
                                  collapse control, and consolidated
                                  notification settings, scheduled reminders,
                                  alert history and legacy background-agent
                                  controls inside Settings & backup.
                                  Preserved individual area expansion and all
                                  reminder behavior. Verified with
                                  JavaScript/CSS/manifest checks and
                                  synthetic browser tests at desktop and
                                  mobile viewport sizes; actual PC/phone
                                  deployment remains user verification.

  **v1.7.0**                      Added manually selectable Light and Dark
                                  themes and customizable accent colors
                                  (Forest, Ocean, Teal, Violet, Amber, Rose
                                  and custom). Appearance preferences are
                                  stored separately per device/browser and
                                  are excluded from workspace data, exports
                                  and Arianet synchronization. No database or
                                  workspace-schema migration; no external
                                  dependencies. Sounds and general UI
                                  animations remain deferred to later
                                  releases.

  **v1.7.1**                      Established a foundational motion system
                                  using shared CSS timing/easing tokens and a
                                  small JavaScript `Motion` controller. Added
                                  subtle shared control/card/panel
                                  transitions, page navigation, modal and
                                  sidebar/context-panel transitions, toast
                                  and record feedback, and animated
                                  collapsible regions. Added a device-local
                                  animation on/off preference in Appearance;
                                  operating-system reduced-motion takes
                                  priority. The existing reminder alarm
                                  dialog/scheduling and sound behavior remain
                                  separate. No workspace/schema or Arianet
                                  changes and no external dependencies.

  **v1.7.1.1**                    Motion refinement patch based on the user's
                                  PC and mobile testing feedback. Increased
                                  centralized fast/standard/slow durations
                                  from 120/180/240ms to 170/260/350ms
                                  (approximately 40--45% longer), replaced
                                  abrupt easing with smoother balanced
                                  curves, reduced travel distances and
                                  check-control press scale, migrated
                                  remaining 150ms sidebar/property-chip
                                  transitions to shared tokens, and added
                                  temporary compositor hints only to actively
                                  animated elements. Preserved the
                                  device-local motion toggle, reduced-motion
                                  behavior, reminder alarm pulse, themes,
                                  accent preferences, workspace data and
                                  Arianet sync. No new dependencies or
                                  database changes.

  **v1.7.1.2**                    Added three device-local animation speed
                                  profiles in Settings → Appearance: Fast
                                  preserves v1.7.1.1 timings (170/260/350ms),
                                  Standard uses 210/325/400ms, and Slow uses
                                  255/390/450ms. The selection is stored
                                  alongside the existing animation enabled
                                  preference, loaded before first paint, and
                                  remains separate from workspace data and
                                  Arianet sync. Existing saved
                                  `{enabled: boolean}` preferences migrate
                                  automatically to Fast. Reduced-motion
                                  accessibility behavior remains
                                  authoritative. No changes to the reminder
                                  alarm, workspace schema, cloud integration
                                  or external dependencies.

  **v1.7.2**                      Added the centralized `LIFE_SOUND`
                                  interface-audio controller with semantic
                                  event/category fallbacks; bundled the
                                  user's seven named WAV assets; reviewed the
                                  Persona 3 Reload archive but excluded its
                                  unlicensed game-derived files from the
                                  public deployment, mapping uncovered UI
                                  categories to the seven supplied sounds;
                                  added a device-local enable/disable setting
                                  in Appearance; integrated feedback for
                                  navigation, tabs, dialogs, toggles, item
                                  creation/saving/completion/reopening and
                                  destructive warnings; added a separate
                                  optional service-worker sound cache. The
                                  existing reminder alarm controller and its
                                  setting remain independent. No workspace
                                  schema, Arianet, cloud or external
                                  dependency changes. Custom uploads,
                                  sound-pack selection and volume controls
                                  intentionally excluded. The seven supplied
                                  COMSE files also have unverified license
                                  status; verify rights before public
                                  redistribution.

  **v1.7.2.1**                    Fixed the v1.7.2 sound playback failure:
                                  the controller now requests the exact seven
                                  COMSE filenames present in the user's
                                  GitHub `/sounds/` folder instead of the
                                  normalized aliases used in the initial
                                  patch. The URL builder percent-encodes
                                  special filename characters such as `&` and
                                  `,`. Bumped the app and service-worker
                                  versions to force a fresh cached
                                  application shell. No workspace schema,
                                  reminder-alarm or Arianet changes.

  **v1.7.3**                      Reassigned navigation, tab and
                                  modal-transition feedback to the same
                                  `COMSE_00.defalut_click_&_navigation.wav`
                                  asset used for ordinary clicks; the
                                  mislabeled `COMSE_03.speedy_transition.wav`
                                  file remains bundled but is no longer
                                  played. Added a 0--125% master volume
                                  slider in Settings → Appearance → Interface
                                  sounds, with 100% preserving existing
                                  per-sound levels and a modest 125% boost.
                                  The enabled state and volume share the
                                  existing path-scoped device-local sound
                                  preference; legacy `{enabled: boolean}`
                                  settings default to 100% without losing the
                                  enabled choice. The volume is applied to
                                  both Web Audio and HTML Audio fallback
                                  playback. Bumped the app and service-worker
                                  versions to 1.7.3; retained the separate
                                  `sounds-v1` cache because audio assets
                                  themselves did not change. No workspace
                                  schema, Arianet, cloud or reminder-alarm
                                  changes and no external dependencies.

  **v1.7.4**                      Added independent per-life-area visibility
                                  controls for Goals, Projects, Tasks, Info
                                  Vault, and Events & milestones in the Edit
                                  life area modal. Disabled sections are
                                  removed from that area's overview and
                                  relevant sidebar shortcuts, while their
                                  records remain intact and available from
                                  global views/search. New areas default to
                                  all sections enabled; `Model.validate()`
                                  safely supplies the same defaults when
                                  loading existing v1 workspace data or older
                                  JSON backups, so no workspace-version
                                  migration is required. The overview grid
                                  adapts to the enabled pillar count, and
                                  stale/direct links to disabled subpages
                                  return to the area overview. Section
                                  choices are stored on canonical area
                                  records and use the existing
                                  local-first/Arianet synchronization path.
                                  The initial-sync fresh-workspace check also
                                  treats customized section maps as real
                                  local changes, preventing an empty but
                                  customized workspace from being mistaken
                                  for untouched defaults. No new
                                  dependencies; reminder, sound, motion, and
                                  workspace schema-version behavior remain
                                  unchanged.

  **v1.8.0**                      Unified the four main sections (Tasks,
                                  Projects, Goals and Info Vault) with inline
                                  quick-add bars and consistent filter-tab
                                  layouts; removed the redundant top-right
                                  create buttons from those pages. Removed
                                  Inbox, Waiting, Someday and Recurring
                                  activities from the task filter row. Added
                                  project/goal/reference completion
                                  checkboxes with type icons beside each
                                  checkbox; projects and goals restore their
                                  previous status when reopened, and
                                  references now support `completed`.
                                  Replaced the nested item-type native select
                                  with a direct choice list. New Calendar
                                  entries create scheduled tasks. Calendar
                                  event, recurring activity,
                                  interest/possibility and milestone types
                                  are no longer offered for new records;
                                  existing records are retained and not
                                  automatically converted or deleted.
                                  Life-area editing now presents four visible
                                  section switches; the old `events`
                                  preference remains in stored area data for
                                  compatibility. No workspace schema-version
                                  migration or new runtime dependency;
                                  `APP_VERSION` and `LIFE_APP_VERSION` were
                                  bumped together to 1.8.0. Development
                                  checks passed: all eight inline scripts and
                                  the service worker passed `node --check`;
                                  the manifest parsed; synthetic Model
                                  validation, legacy-record preservation,
                                  reference completion, shared filter logic,
                                  row checkbox/icon markup and quick-add
                                  markup tests passed. A headless Chromium
                                  smoke test could not be completed in this
                                  environment, so live browser, deployed PC
                                  and phone verification remain outstanding.

  **v1.8.1**                      Redesigned the shared item-property
                                  controls so descriptors sit above separate,
                                  consistently sized selection buttons; the
                                  responsive grid prevents long values from
                                  pushing controls off-screen and applies
                                  across record types. Added Priority and
                                  Repeat properties to Tasks, Projects, Goals
                                  and References. Projects and Goals repeat
                                  from their due/target date; References now
                                  have a Review date used as their repeat
                                  anchor. The existing
                                  daily/weekly/monthly/custom recurrence
                                  engine advances the same record on
                                  completion and records the completed
                                  occurrence in history; Projects/Goals
                                  return to their previous non-completed
                                  status, References return to `open`, and
                                  Tasks retain their existing `not_started`
                                  behavior. Extended Model validation and
                                  completion handling to the three additional
                                  record types. Workspace schema remains
                                  version 1; no new dependencies, database
                                  migration or cloud-sync architecture
                                  changes. Bumped the app and service-worker
                                  versions to 1.8.1 for the application-shell
                                  update.

  **v1.8.2**                      Reworked the record editor property strip
                                  into one compact horizontal row with seven
                                  consistent columns and smaller controls,
                                  including narrow-screen sizing. Replaced
                                  the nested native selects inside Status and
                                  Priority popovers with direct choice
                                  buttons, eliminating the extra dropdown
                                  interaction. Removed the More / Properties
                                  control and added a dedicated Links popover
                                  for editing life-area (`areaIds`) and
                                  record (`relatedIds`) relationships. Moved
                                  Needs attention into the Status control as
                                  a toggle backed by the existing `flag`
                                  field, preserving attention-engine behavior
                                  without adding a status enum or changing
                                  workspace data. Kept Project/Goal outcome
                                  and manual-progress fields available inline
                                  and moved legacy recurring-activity
                                  configuration into its Repeat control. No
                                  workspace schema migration, new runtime
                                  dependency, or cloud-sync change. Bumped
                                  `LIFE_APP_VERSION` and service-worker
                                  `APP_VERSION` together to 1.8.2 for the
                                  application-shell update.

  **v1.8.4**                      Corrected the record-editor property strip
                                  after feedback that the v1.8.2 controls
                                  were too small: replaced seven equal-width
                                  columns with content-sized controls,
                                  restored selected-value typography to 13px
                                  and muted descriptors to 10px, and set a
                                  compact 34px minimum control height.
                                  Desktop retains one horizontal row; narrow
                                  screens use a readable two-column layout
                                  instead of shrinking text. Fixed sidebar
                                  scroll loss caused by `render()` replacing
                                  the complete `#app` shell: the last
                                  manually selected `.sidebar.scrollTop` is
                                  tracked and restored on the replacement
                                  sidebar, including navigation, settings
                                  changes and collapse/expand. The saved
                                  value is not overwritten when a collapsed
                                  or temporarily shorter sidebar clamps its
                                  actual scroll position. No workspace
                                  schema, localStorage key, Arianet merge
                                  behavior, reminder scheduling, record
                                  relationships or runtime dependencies
                                  changed. Updated `AGENTS.md` to make the
                                  agreed README-and-Project-Guide update
                                  cadence explicit. Bumped `LIFE_APP_VERSION`
                                  and service-worker `APP_VERSION` together
                                  to 1.8.4 for the application-shell update.

  **v1.9.0**                      Added a shared live twelve-hour timeline to
                                  the right sidebar and Calendar's Today
                                  view, with a stationary NOW marker and
                                  smoothly advancing time/event positions.
                                  The window spans six hours before and after
                                  local system time; timed entries across
                                  date boundaries are supported, while
                                  date-only entries are not assigned invented
                                  times. Moved Today beside Month/Week/Agenda
                                  and made it open the live view. Added
                                  independent previous/next month navigation
                                  to the right-sidebar mini calendar;
                                  selecting a date continues to open it in
                                  main Calendar Agenda. Kept the existing
                                  ReminderEngine/browserReminderTick path
                                  unchanged, so reminders remain independent
                                  of timeline visibility. No workspace
                                  schema, local-storage key, Arianet data
                                  format, merge behavior or runtime
                                  dependency changes. Bumped
                                  `LIFE_APP_VERSION` and service-worker
                                  `APP_VERSION` together to 1.9.0.
                                  Development checks: inline JavaScript
                                  syntax, service-worker syntax, manifest/CSS
                                  validation, synthetic timeline
                                  range/date-boundary tests, mini-calendar
                                  state/action checks and ZIP integrity. Real
                                  browser and device verification remain
                                  user-side checks.

  **v1.9.1**                      Fixed the mobile right-sidebar live clock
                                  being hidden by the main navigation's
                                  mobile `.sidebar { display: none; }` rule.
                                  The sidebar clock section and timeline
                                  track now use a dedicated
                                  `live-clock-sidebar` class, while the
                                  existing `data-live-kind="sidebar"` refresh
                                  identifier is preserved. Updated the app
                                  and service-worker versions together to
                                  1.9.1 to refresh the application shell. No
                                  workspace schema, data, calendar logic,
                                  reminder delivery, or Arianet behavior
                                  changed. Development checks covered
                                  JavaScript syntax, CSS parsing, class
                                  separation, version alignment and ZIP
                                  integrity; actual phone/desktop visual
                                  verification remains a user-side check.
  ---------------------------------------------------------------------------

| **v1.10.0** \| Added per-device Web Push registration in Settings &
  backup → Reminders & alerts, using the existing Arianet authenticated
  REST client and subscription-table RLS. Added service-worker `push`
  handling to display server-sent notifications while Life is closed;
  existing notification-click routing opens Life and the associated
  item. Embedded only the VAPID public key in the PWA; private
  VAPID/webhook/service-role credentials remain server-side. Preserved
  local-first workspace storage, workspace schema version 1, cloud merge
  behavior and the existing in-page alarm. Development checks covered
  inline JavaScript syntax, service-worker syntax, manifest JSON,
  version alignment, push payload handling and ZIP integrity. Actual
  subscription creation, Arianet push delivery and PC/phone
  closed-browser behavior require live user-side verification. \|
| **v1.10.1** \| Fixed Live Clock overlap for entries with identical
  timestamps by vertically stacking individual cards around their shared
  time position; each card remains independently clickable and stacks
  are clamped within the timeline track. Restored the Delete action in
  the mobile item-editor footer while keeping Archive hidden on narrow
  screens. Updated `LIFE_APP_VERSION` and service-worker `APP_VERSION`
  together to 1.10.1. No workspace schema/data migration, localStorage
  key, Arianet synchronization, Web Push pipeline, reminder engine or
  runtime dependency changes. Development checks covered JavaScript
  syntax, version alignment, synthetic same-time layout and
  edge-clamping cases, mobile delete-action markup/CSS, manifest parsing
  and ZIP integrity; actual phone/desktop visual verification remains a
  user-side check. \|
| **v1.10.2** \| Added one shared pointer-based drag-and-drop controller
  for manual life-area ordering in the sidebar, Manage Life Areas list
  and dashboard Life Overview, plus dashboard-panel ordering. Mouse and
  touch dragging are supported; keyboard arrow keys move the focused
  item. The canonical life-area array is kept in sync with optional
  `settings.areaOrder`, while dashboard panel order uses optional
  `settings.zoneOrder`; older v1 workspaces safely derive defaults
  without a migration. The existing cloud settings timestamp merge
  synchronizes these preferences, with the most recently updated
  settings order winning during concurrent changes. Existing dashboard
  visibility controls remain unchanged; resizing is not included. Bumped
  `LIFE_APP_VERSION` and service-worker `APP_VERSION` together to
  1.10.2. No workspace schema-version change, Arianet backend change or
  new runtime dependency. Development checks covered all inline
  JavaScript syntax, service-worker syntax, manifest/CSS parsing,
  synthetic legacy/default ordering normalization, area-order cloud
  merge selection, dashboard visible-slot order preservation and ZIP
  integrity; actual touch/mouse visual behavior and cross-device live
  sync remain user-side checks. \|
| **v1.10.3** \| Replaced separate due/deadline/scheduled date controls
  with a unified Dates property editor and canonical per-record
  `dates[]` entries (`id`, local `date`, optional local `time`,
  `deadline`). Records remain single canonical items; distinct date/time
  entries project to Calendar, Agenda, Today/Upcoming and Live Clock,
  while exact duplicates merge and a completed item removes all its
  active projections. Added five-minute time choices plus a
  no-specific-time option, preserving existing non-five-minute values.
  The validator lazily normalizes legacy `due`, `dueTime`, `scheduled`,
  `nextDate` and `time` fields, and compatibility mirrors keep the
  existing workspace schema at version 1. Deadline attention now uses
  explicitly flagged date entries. Repeat rules point to one selected
  `dateId` and advance only that date on completion. The client-side
  ReminderEngine (browser/PWA and desktop alarm integration) resolves
  `dateId` while retaining `due`/`scheduled` anchor values for existing
  server compatibility. The existing Arianet SQL dispatcher is not yet
  multi-date aware: closed-browser Web Push remains compatible with the
  first mirrored deadline and first ordinary date per record until the
  dispatcher SQL is updated and tested. No database table migration,
  workspace schema-version bump or new runtime dependency. Development
  checks covered inline JavaScript syntax, model
  migration/deduplication/calendar/repeat tests, reminder date
  resolution, service-worker syntax, CSS/manifest parsing and ZIP
  integrity; actual visual/mobile and multi-device/Web Push verification
  remain user-side checks. \|
| **v1.10.4** \| Hotfixed the unified-date record editor's save failure:
  both `formRecord()` and `saveRecordDraft()` now declare their
  reassigned record drafts with `let` rather than `const`, allowing
  `Model.syncLegacyDateFields()` to complete. This restores
  property-chip refresh, debounced local autosave, Save & close,
  close-button/Escape handling and the existing post-modal cloud-sync
  queue. Removing a Task's default scheduled date now persists as
  `dates: []` with legacy `due`, `dueTime` and `scheduled` mirrors
  cleared; explicit empty date arrays remain empty through validation,
  while newly created Tasks retain their existing today-date default. No
  workspace schema/storage-key/Arianet backend/merge/reminder changes or
  new dependencies. Development checks used synthetic headless Chromium
  tests with the complete `index.html` and a test-only local-storage
  shim. They reproduced the original TypeError, then verified date
  removal/chip refresh, autosave, immediate Save & close before the
  debounce fires, close-button and Escape flows, persisted empty dates
  after reopening/validation, row metadata without a date, desktop
  timed-deadline creation, mobile date removal, and the normal
  cloud-queue triggers (`push` and `after-modal`). JavaScript syntax,
  manifest parsing, service-worker syntax, version alignment and ZIP
  integrity were also checked. The cloud queue was stubbed to verify
  invocation; no live Arianet round-trip or real-device delivery was
  performed. \|

| **v1.13.1** \| Hotfixed deletion-warning audio integration using the
  user-supplied `COMSE_02.before_deletion_negative_warning_popup.wav` at
  `sounds/COMSE_02.before_deletion_negative_warning_popup.wav`. The
  supplied asset was verified as mono 44.1 kHz PCM16 WAV, 0.424 seconds;
  its packaged SHA-256 matches the uploaded file. The warning URL now
  carries `?v=1.13.1`, and the service worker's independent on-demand
  sound cache was rotated from `sounds-v1` to `sounds-v2`, invalidating
  potentially stale same-filename responses. The centralized
  `LIFE_SOUND` controller remains authoritative and respects the
  device-local sound enable/volume settings; the warning gain was raised
  from 0.43 to 0.62, currentTime is only reset after media metadata is
  available, and load/play errors are logged rather than silently
  replaced with a generic click. Permanent record deletion and workspace
  reset now use non-blocking in-app confirmation dialogs; Life Area
  deletion already used one. All three play the warning when the
  confirmation opens, allowing the sound to load/play before
  confirmation instead of relying on a blocking native
  `window.confirm()`. Archive and backup restore remain excluded. No
  workspace schema, localStorage key, Arianet backend,
  SQL/Cron/webhook/Function, Web Push, reminder logic or runtime
  dependency changed. Updated `LIFE_APP_VERSION` and service-worker
  `APP_VERSION` together to 1.13.1. Static validation covered all eight
  inline JavaScript blocks, service-worker syntax, CSS/manifest parsing,
  exact uploaded-vs-packaged WAV hash, sound URL/version/cache
  alignment, event-to-asset mapping and destructive-flow ordering. The
  browser execution environment blocked local HTTP navigation, so
  interactive playback and deployed PWA cache verification remain
  outstanding; verify the sound on the deployed installation with
  Interface sounds enabled. \|
| **v1.13.2** \| Fixed the deletion-warning playback path after the
  v1.13.1 hotfix still failed in the user's deployed app. Source
  inspection identified that `item.delete.warning` was the only event
  forced through a standalone HTMLAudio element; all other effects used
  Web Audio. `Sound.unlock()` resumes `AudioContext` but did not
  explicitly unlock the separate HTMLAudio player, and the previous VM
  test mocked `Audio.play()` rather than exercising a browser media
  pipeline. Removed the warning-specific HTMLAudio branch; the warning
  now loads through `fetch`, decodes through `decodeAudioData`, and
  plays through `AudioBufferSourceNode` and the existing per-sound gain,
  with the same `AudioContext` user-gesture unlock as other effects.
  `prepare()` now preloads all six registered sounds. HTMLAudio remains
  a fallback when Web Audio is unavailable or cannot load/decode/start
  the asset, and fallback is for the same sound rather than a generic
  click. Preserved sound enable/volume settings and the warning call
  sites for permanent record, Life Area and workspace-reset
  confirmation; Archive and backup restore remain excluded. Bumped the
  asset URL to `?v=1.13.2`, service-worker cache namespace to
  `sounds-v3`, and app/service-worker versions to 1.13.2. The exact
  user-supplied WAV remains bundled and SHA-256 verified. No workspace
  schema, storage key, Arianet, Web Push, reminder logic or runtime
  dependency changed. Tests: all eight inline JS blocks, service worker,
  CSS and manifest parsed; event mapping, warning call sites, asset
  path/hash and cache/version alignment checked. A real Chromium test
  with the actual WAV bytes exercised a real AudioContext resume,
  decodeAudioData and AudioBufferSourceNode start from a user click. The
  browser harness blocks local HTTP/file navigation, so full
  app/service-worker integration and audible physical-device playback
  remain outstanding. \|
| **v1.14.0** \| Combined Batch 7 (Item viewing experience) and Batch 9
  (Item appearance) at the user's request; Batch 8 remains the next
  planned update and will be developed in stages. Existing records now
  open in a read-only document view with a static property summary and
  rendered structured content. Clicking the title or description/content
  area enters edit mode and focuses the corresponding field; an explicit
  Edit button is also available. New records open directly in edit mode.
  View mode avoids constructing editable property
  controls/title/contenteditable and returns early from
  `saveRecordDraft()` / `flushDocumentSave()` so it cannot invoke the
  form parser on missing controls. Existing edit mode retains the
  original property chips, structured RichDocument adapter, autosave,
  Save & close and cloud queue. Added a Full screen control to the
  record dialog; it expands the dialog to the app viewport without the
  browser Fullscreen API, retains state while switching view/edit in the
  same session, and Escape exits full-screen before normal dialog close.
  Added workspace-level `settings.itemAppearance` for all stored item
  types, including preserved legacy types. The settings panel lets each
  type choose from the built-in SVG icon set, use the theme color or a
  custom six-digit hex color, and reset defaults. Shared `itemIcon()`
  now renders customized icons in item rows, editor identity, global
  navigation, life-area subsection navigation/pillars, quick-add type
  menus, empty states and type selectors. Completable types can hide
  their list checkbox; a distinct Complete/Reopen row action and the
  view-mode Mark complete/Reopen action remain available, using the
  existing completion status/timestamp/repeat/progress behavior.
  Inbox/Recurring/Interest do not expose irrelevant completion-checkbox
  settings. `Model.fresh()` and `Model.validate()` add and normalize
  optional `settings.itemAppearance`; older schema-v1 workspaces/backups
  receive safe defaults. Settings use existing workspace persistence,
  JSON backup and Arianet synchronization. No schema-version bump,
  storage-key change, Arianet backend/Web Push/reminder change or new
  runtime dependency. Updated `LIFE_APP_VERSION` and service-worker
  `APP_VERSION` together to 1.14.0; `sounds-v3` remains unchanged
  because no audio asset changed. Tests: all eight inline JavaScript
  blocks passed Node syntax checks; service-worker syntax passed; CSS
  and manifest parsed; ZIP integrity checked. A synthetic headless
  Chromium interaction fixture using `page.set_content`, a test-only
  base-URL rewrite and localStorage shim verified existing-record view
  mode, title/content click-to-edit, explicit Edit from both the record
  view and item hierarchy detail, new-record edit mode, Save & close
  persistence of title and structured document, explicit close,
  full-screen toggle and Escape, full-screen state preservation while
  entering edit mode, per-type icon shape/color,
  theme-color/custom-color switch, checkbox hiding, alternate
  Complete/Reopen actions in rows and view mode, completion status
  transitions, `Model.load()` settings persistence, legacy schema-v1
  validation defaults, icon-path coverage, and no horizontal overflow at
  390px including the mobile full-screen editor. No browser runtime
  errors were observed. The browser test did not register the service
  worker or connect to live Arianet; deployed PWA, live sync and
  physical PC/phone verification remain outstanding. \|
| **v1.14.1** \| Redesigned Batch 9 appearance UX. Settings now expose
  system-wide defaults for Task, Project, Goal, Reference and Item box
  only; legacy types remain data-compatible but disappear from the
  settings panel. Added a clickable icon control beside each record
  title in view and edit modes. The searchable contextual picker covers
  all 55 bundled SVG symbols, preset colors, a custom color input,
  Remove icon and Use type default. Per-record `iconAppearance`
  overrides take precedence over type defaults and are sanitized by
  `Model.validate()`; optional fields are stored on the canonical record
  and therefore travel through JSON backups and existing Arianet record
  sync. Hidden icons omit the row icon wrapper so titles shift left
  without a blank slot; an Add icon action in the kicker allows
  restoring a removed/default-hidden icon. Existing type-level checkbox
  visibility and Complete/Reopen actions remain unchanged. Workspace
  schema stays v1; no backend, storage-key, reminder, Web Push, sound or
  dependency changes. `LIFE_APP_VERSION` and service-worker
  `APP_VERSION` updated together to 1.14.1. Tests: all eight inline
  scripts, service worker, CSS, manifest and ZIP integrity; Chromium
  tests for picker, search, preset/custom/default colors, remove/reset,
  record/default precedence, validation, backup compatibility,
  persistence and responsive behavior. Live Arianet and physical-device
  verification remain outstanding. \|

## 15. How a new AI agent should resume work

Upload or provide:

1.  The latest complete repository ZIP (or access to the current
    repository contents).
2.  This `docs/PROJECT_GUIDE.md`.
3.  `AGENTS.md`.

Then use this handoff prompt:

> We are continuing development of the existing Life personal workspace.
> Read `AGENTS.md`, `README.md` and `docs/PROJECT_GUIDE.md` first, then
> inspect the complete latest source package. Treat the source as
> authoritative for implementation and this Project Guide as the record
> of product intent and decisions. Confirm the actual app version and
> identify differences from the guide. Read Section 13 in full: the
> current release is v1.21.2. Batch 12 is complete. Batch 13 is next. Batch 10 --- Welcome experience is complete in
> v1.19.0, refined in v1.19.1. Batch 11 --- Visual and typography
> refinements --- was delivered in v1.20.0 and refined through v1.20.4;
> the user confirmed the v1.20.4 settings hotfix. Batch 27 --- Embedded
> personal music player --- is low priority and optional. Roadmap
> approval is not implementation commissioning; wait for an explicit
> request before changing code. Do not rebuild the app. Summarize
> architecture, universal item creation and flexible hierarchy,
> persistence, Arianet sync, reminder behavior, known limitations and
> safe update workflow. For releases, test, disclose test limitations,
> update README and this Project Guide (including release history), and
> preserve permanent AGENTS.md rules unless they change.

The agent should not request the entire old chat export unless a
historical detail is genuinely missing. The chat export is supplementary
evidence; this guide plus the latest source should be sufficient for
normal continuation. \| **v1.11.0** \| Added optional `parentId`
hierarchy links for Goal → Project → Task → nested Task subtasks while
retaining schema version 1 and the existing canonical `db.items`
records. Goal details list Projects; Project details list Tasks and
calculate automatic progress from all non-archived descendant Tasks,
including nested subtasks; Task rows show an inline `+ Add subtask`
composer that supports further nesting and independent completion.
Contextual Add actions create the appropriate child type, life-area
context follows parent relationships, and legacy Task → single-Project
`relatedIds` links are promoted to `parentId` without deleting the
original link. Invalid/self/cyclic parent links are safely detached;
deleting a parent preserves and promotes direct children when valid
rather than cascading deletion. Project desired-outcome/manual-progress
editing is removed while legacy stored values are retained; Goal fields
remain unchanged. Inline-created subtasks start without an automatic
date; normal Tasks retain their today-date default. No Arianet
schema/backend/Web Push change, workspace schema-version migration or
new runtime dependency. Development checks covered all eight inline
JavaScript syntax blocks, service-worker syntax, manifest JSON, CSS
parsing, synthetic Model hierarchy/migration/cycle/context/progress
tests, and a 5,000-task hierarchy traversal test. Headless Chromium DOM
interaction tests used a test-only base-URL and local-storage shim to
verify nested subtask creation, third-level nesting, independent
completion, legacy project-task migration, automatic Project progress,
contextual Add actions and no horizontal overflow at a mobile viewport.
The service worker was not registered in that test; deployed browser,
physical PC/phone, live Arianet sync and real-device visual verification
remain outstanding. \| \| **v1.11.1** \| Refined the v1.11.0 hierarchy
UI: task rows now show a compact collapse/expand control only when they
have visible Task children, including nested subtasks; collapsing a node
hides its entire descendant subtree. Removed always-visible
`+ Add subtask` controls from task lists and moved child creation into
the Task editor, where the composer is shown on demand, remains open and
clears after successful additions, and supports Enter/Escape without
nesting another HTML form inside the editor form. Removed Goal Desired
outcome and Manual progress fields from the editor and detail view.
Goal, Project and Task-with-subtasks progress now shares one automatic
calculation based on active non-archived descendant Tasks, including
nested subtasks; progress is displayed in applicable rows, details and
editors. Legacy Goal `outcome` and `progress` values are retained in
stored data and backups but are no longer displayed or used. The
collapse state is temporary in-memory UI state and resets after reload.
Workspace schema remains version 1; no new parent fields, storage keys,
Arianet/Web Push changes, database migration or runtime dependency.
Development checks covered all eight inline JavaScript syntax blocks,
service-worker syntax, synthetic Chromium UI interactions for
collapsible parent/nested task trees, hidden list-level Add actions,
editor-only child creation, rapid multiple entry, Enter/Escape,
protection against discarding an unfinished subtask draft, Save & close,
Goal/Project/Task progress recalculation, preservation of legacy Goal
fields, and a synthetic 5,000-additional-descendant progress-index test.
No page runtime errors occurred in the test fixture; the 390px mobile
viewport also showed no horizontal overflow in the Task or Goal editor.
Live Arianet synchronization, deployed service-worker behavior and
physical PC/phone verification remain outstanding. \| \| **v1.12.0** \|
Replaced type-specific quick-add actions with a universal Add item bar
and contextual type menu offering Goal, Project, Task and Reference
(displayed as Info Vault in the type menu). The bar is available on Life
Area overview/subsection pages, global Goals/Projects/Tasks/Info Vault
pages, individual item hierarchy pages and the record editor; the old
single-type top-right Life Area Add action is removed. Generalized
optional `parentId` relationships so any of Goal, Project, Task and
Reference (displayed as Info Vault in the type menu) can contain any
other, including Goal → Goal and Project → Project, at unlimited depth.
Inbox and legacy types remain outside the hierarchy picker. Contextual
child creation inherits life-area IDs from the parent/ancestor chain;
area-level creation uses the current area's ID. Item detail pages and
type-specific views now render mixed-type descendants with collapse
controls for every parent that has children. Existing bottom-up progress
calculation counts descendant Tasks through mixed-type branches. Task →
Task quick-add preserves the prior no-default-date behavior; other newly
created Tasks keep the normal today-date default. The editor quick-add
is a non-form control group; unfinished typed titles block
close/save/navigation until a type is selected or the field is cleared.
`Model.canParent()` now accepts any pair from the four hierarchy types;
invalid/self/cyclic links are still safely detached. Workspace schema
remains version 1; no Arianet backend, Web Push, merge format,
local-storage key, database migration or runtime dependency changes.
Updated `LIFE_APP_VERSION` and service-worker `APP_VERSION` together to
1.12.0. Development checks covered all eight inline JavaScript blocks,
service-worker syntax, CSS parsing, contextual creation on
area/global/item/editor surfaces, Goal → Task, Goal → Project, Goal →
Goal, Project → Project, Task → Reference, Reference → Task and Task →
Task relationships, life-area inheritance, progress across mixed
branches, Model validation/cycle rejection, Save & close, pending-draft
protection, menu keyboard behavior, collapse/expand, mobile menu bounds
at 390px, no horizontal overflow and zero browser runtime errors in the
synthetic Chromium fixture. Live Arianet sync, deployed service-worker
behavior and physical PC/phone verification remain outstanding. \| \|
**v1.12.1** \| Fixed the record-editor CSS stacking conflict between the
universal Add item bar and the item-property strip. The quick-add
container no longer creates a higher stacking context than the property
bar, so Status, Dates, Priority, Repeat, Reminder and Links popovers
remain visible above it. The quick-add type menu keeps its own elevated
stacking level when opened. This is a presentation-only hotfix: no
creation behavior, hierarchy rules, workspace data, schema,
local-storage key, Arianet sync, Web Push or runtime dependencies
changed. Updated `LIFE_APP_VERSION` and service-worker `APP_VERSION`
together to 1.12.1. Static JavaScript/CSS checks, ZIP integrity and a
Chromium CSS stacking-context fixture passed; live backend, deployed PWA
and physical-device testing remain outstanding. \| \| **v1.13.0** \|
Combined Batch 5 Safe deletion and Batch 6 Unified sorting. Permanent
record deletion now captures an in-memory five-second Undo snapshot with
the same record ID and original array position, affected direct-child
`parentId` values, and related-record links. Undo restores those fields,
stamps fresh `updatedAt` values and clears the existing cloud deletion
tombstone through `cloudTrackLocalChange()`, then uses the existing
cloud queue. Multiple pending deletes are undone newest-first; the
window does not survive reload, and archive / life-area delete /
workspace reset are not undoable. Pending snapshots are cleared before
reset or backup restore. Added one sorting comparator and UI control for
global type pages, Life Area sections/subsections and individual item
child lists, with Original order, updated/created date, title, deadline,
scheduled date, priority and completion modes. Per-type preferences are
stored in `settings.sortOrders` and validated with backward-compatible
defaults; settings use existing cloud synchronization. The
deletion-warning sound now precedes permanent record delete, life-area
delete and workspace-reset confirmations; archive and backup restore are
excluded. No schema-version, localStorage key, Arianet backend,
SQL/Cron/webhook/Function, Web Push, reminder or runtime dependency
changes. Updated `LIFE_APP_VERSION` and service-worker `APP_VERSION`
together to 1.13.0. All eight inline JavaScript blocks and the service
worker passed Node syntax checks; CSS parsing passed; Node VM tests
covered Model sort defaults/sanitization,
title/created/deadline/priority/completion ordering, original order,
record snapshot/undo of nested parent links and relatedIds, tombstone
clearing, fresh restored timestamps and the 5,000ms expiry value.
Destructive-action sound wiring was statically checked. Browser
interaction tests could not run because the execution environment
blocked local/file browser navigation; live Arianet sync, deployed PWA
and physical-device verification remain outstanding. \|

### 4.16 Rich text editor Stage 1 --- v1.15.0

v1.15.0 begins Batch 8 using the existing `RichDocument` structured JSON
adapter and native `contenteditable`; no external editor framework or
new runtime dependency was introduced. Inline mark
normalization/rendering now supports strikethrough, inline code,
highlight and safe hyperlinks. Paragraph and heading nodes can
optionally preserve `dir: rtl|ltr`. The toolbar adds these formatting
actions, link insertion/editing/removal, active states, RTL/LTR controls
and retains existing headings/lists/undo/redo. Selection is captured
before toolbar interaction and restored before commands. Keyboard
shortcuts: Ctrl/Cmd+B, I, U, K and Ctrl/Cmd+Shift+X. Copy/paste uses an
allowlisted formatting sanitizer; link protocols are restricted to http,
https and mailto. Unsupported markup, arbitrary styles, scripts and
embedded media are not preserved. Existing document schema version
remains unchanged; optional marks/attrs are backward-compatible and old
content normalizes as before.

**Known limits:** formatting relies on browser `contenteditable` and
`execCommand` for common operations; inline code/highlight use simple
wrapper insertion and require a text selection. Hyperlink editing uses a
small URL prompt. RTL/LTR applies to the current paragraph/heading, not
a document-wide setting. No image, media, table, checklist, code-block
or toggle-block support is included in this stage. Live Arianet sync and
deployed PWA behavior require user verification.

Tests: all eight inline JS blocks pass Node syntax checks;
service-worker syntax passes; app and service-worker versions both set
to 1.15.0. Full interactive browser/device and live-cloud tests remain
outstanding.

| **v1.15.0** \| Batch 8 Stage 1. Extended RichDocument inline marks for
  strikethrough, inline code, highlight and safe hyperlinks; added
  hyperlink insert/edit/remove, toolbar active states, selection
  preservation, keyboard shortcuts, sanitized copy/paste and
  paragraph-level RTL/LTR. Kept native contenteditable and existing
  structured JSON adapter; no new dependencies or schema-version bump.
  Eight inline scripts and service worker pass Node syntax checks.
  Browser interaction, physical device, deployed PWA and live Arianet
  verification remain outstanding. \|

## v1.15.1 --- Editor hotfix

Inline code and highlight toggle on selected text. Mixed selections gain
the format once. Selecting part of a formatted passage leaves the
surrounding text formatted. Click a link to open it in edit or view
mode. Drag to select its text for editing. Links now retain separate
destinations through document conversion. Check any links that were
already saved with incorrect addresses in v1.15.0.

Node syntax checks passed for the inline scripts and service worker.
Synthetic DOM tests covered 20 toggles per format, nested partial
removal, adjacent URLs, and simulated link opening. Live browser
navigation, mobile and cloud sync remain unverified. Next planned work
remains Batch 8 Stage 2.

## v1.16.0 --- Interactive document blocks

Select paragraphs or place the cursor on a line and choose a checklist,
bullet list, numbered list or quote. Enter continues a list. Enter on an
empty row moves out one level. Tab and Shift+Tab or the two toolbar
arrows indent and outdent rows. Indenting needs a previous sibling. The
divider inserts a horizontal rule.

Checkboxes work in view and edit modes and on the item detail page.
Parent and child checks are independent. Checking a row does not
complete the record. Editing uses existing autosave. Viewing uses a
separate document update that checks for stale content, updates the
record timestamp and persists locally without reading form controls. A
pending view-mode checkbox save can sync to Arianet with the dialog
still open. Offline changes use the existing retry flow. Concurrent
changes follow the existing record-level timestamp merge.

The document adapter supports checkList with checked listItem entries
and horizontalRule alongside existing blockquote and list nodes. No
database migration or new dependencies. Update every client before
editing these blocks because older editors may discard them. Back up the
workspace first. Overlay the release files on the existing deployment
and retain the other PWA assets.

Synthetic tests passed for nested row movement, mixed lists, quote and
divider conversion, nested view-mode check and uncheck, local saves,
stale document rejection, failed save handling and mocked Arianet
pushes. JavaScript syntax checks passed. Browser interaction, physical
devices and live Arianet remain unverified. Next planned work was Batch
8 Stage 3, pending approval.

## v1.16.1 --- Hierarchy and hyperlink hotfix

The hierarchy page omits rich descriptions and legacy notes. Open the
item viewer or editor to read the description and tick checkboxes.
Existing documents stay intact.

Select linked text and press Link again to remove just the link.
Ctrl/Cmd+K edits its destination. Clear removes links and inline
formatting from selected text.

Synthetic checks passed for 100,000-character descriptions, hyperlink
insertion, editing, full and partial unlinking, custom formatting
removal, nested lists and mocked checklist sync. Browser layout, native
formatting commands and live Arianet were not tested. No schema change.
Batch 8 Stage 3 remains pending approval.

## v1.17.0 --- Tables and code blocks

-   Table inserts a 2 × 2 grid. Click a cell to use + Row, − Row, + Col,
    − Col or Header. New rows and columns are inserted below or to the
    right of that cell. Tab and Shift+Tab move between cells, exiting
    into a paragraph at either end. Header toggles the first row.
    Removing a populated row or column asks for confirmation. Removing
    the last row or column removes the table after confirmation.
-   Table limits are 100 rows and 20 columns. Cells support plain text
    and basic inline formatting. Pasting inside a cell uses plain text.
    Merged cells, formulas, spreadsheet functionality and nested tables
    are excluded.
-   Code block inserts a separate monospaced text editor with an
    optional language label. Click the language label in edit mode to
    change it. Copy works in both view and edit modes. Tab inserts two
    spaces in the code editor. Blocks preserve plain text, whitespace
    and language through save and reopen. No syntax highlighting library
    or external dependencies.
-   The structured document adapter adds table/tableRow/tableCell and
    codeBlock nodes without changing the existing workspace schema or
    cloud protocol. Upgrade all clients before editing these new blocks,
    since older editors may discard unsupported nodes. Keep a backup and
    use the standard deployment overlay.
-   Synthetic tests passed for the table adapter, row/column operations,
    header toggling, Tab navigation, code escaping, code copy payload
    and previous link/checklist regressions. All eight inline scripts
    and the service worker passed syntax checks. HTML parse and ZIP
    integrity passed. Actual browser interactions, clipboard
    permissions, physical devices and live Arianet were not tested.

Next: further Batch 8 features only after user approval. Toggle lists
and embedded media are outside this release.

## v1.20.3 --- Settings navigation hotfix

The Settings page previously assembled all sections as one render
expression. An exception in any one section could prevent the entire
Settings destination from rendering, even when navigation and other
application subsystems remained healthy. v1.20.3 adds per-section render
isolation for Appearance, default item appearance, Data & privacy, Cloud
synchronization, Reminders & alerts, Attention preferences, Dashboard
and Archived records. A failing section now logs the underlying
exception and displays a contained fallback while the remaining Settings
sections remain accessible.

The post-render `IconMotion.afterRender()` call is also guarded. A
failure in optional SVG animation processing is logged and cannot abort
the render/navigation lifecycle. The animation system remains
presentation-only. This hotfix does not change workspace data, local or
cloud storage keys, synchronization, reminders, icon definitions or user
preferences. `LIFE_APP_VERSION` and service-worker `APP_VERSION` are
both 1.20.3, forcing the installed PWA to fetch the corrected
application shell.

Validation: JavaScript syntax for all inline scripts, service-worker
syntax, HTML structure, CSS parsing, manifest JSON and ZIP integrity
checked. Browser interaction could not be run because Chromium
navigation was blocked by the execution environment
(`ERR_BLOCKED_BY_ADMINISTRATOR`). Live Arianet, deployed PWA and
physical-device behavior remain unverified.

## v1.20.2 --- Animated icon expression controls (Batch 11 refinement)

-   Added device-local **Subtle**, **Normal** and **Expressive**
    animated-icon profiles in Settings → Appearance. Subtle is the
    v1.20.1 baseline; Normal uses approximately 1.3× movement and 1.25×
    duration; Expressive uses approximately 1.5× movement and 1.5×
    duration. The profile adjusts SVG transform amplitudes, part
    staggering and animation durations through the shared `IconMotion`
    controller.
-   The selector includes a preview icon and Replay action. Profile
    selection persists in the existing
    `life.animated-icons.v1@<base-path>` JSON preference next to
    `enabled`. Older preference objects containing only
    `{enabled: boolean}` remain valid and resolve to Subtle.
-   The existing general motion speed still establishes the baseline
    timing for each icon animation. `LIFE_MOTION`, the Animated icons
    enable switch and `prefers-reduced-motion` continue to gate effects.
    The deletion animation is deliberately excluded from profile scaling
    and remains unchanged.
-   No workspace model/schema, icon catalog, icon customization, backup,
    cloud payload, reminder, sound, font or service integration changes.
-   Validation: all eight inline JavaScript blocks and
    `service-worker.js` pass Node syntax checks; `manifest.webmanifest`
    parses as JSON; embedded CSS parses without stylesheet errors; HTML
    parses with the available HTML parser; the 65 icon identifiers
    remain present; the deletion keyframe remains byte-for-byte
    unchanged. A focused synthetic controller test verifies legacy
    preference fallback to Subtle, all three profile timing/amplitude
    values, preference persistence, the general motion gate and
    exclusion of deletion from expression variables. Chromium was
    present but its headless launch hung in this environment, so
    interactive browser rendering, live PWA update behavior, live
    Arianet sync and physical-device rendering remain unverified.

## v1.20.1 --- Universal icon interaction animations (Batch 11 refinement)

-   Reworked the v1.20.0 semantic icon effects around a reusable
    SVG-part animation layer. The renderer separates existing SVG path
    subpaths into individual `<path>` elements without changing their
    geometry or icon identifiers. All 65 bundled icon shapes now receive
    a restrained, one-shot interaction effect; selected familiar shapes
    also receive focused element-level motion (folder flap/paper
    movement, task check flicker, goal target-centre hit, calendar-page
    movement, Dashboard tile reveal, Inbox tray lift and Settings gear
    turn).
-   Sidebar navigation now animates the destination icon for Dashboard,
    Inbox, Calendar, Goals, Projects, Tasks, Info Vault and Settings.
    This replaces the previous Projects-only flip and the
    Dashboard/Calendar deadline-icon substitutions.
-   Opening a record and opening/changing its icon picker animates the
    icon currently resolved by `itemIcon()`, including any per-record
    icon override. The animation layer never chooses or persists an
    icon. Type-level defaults, per-record `iconAppearance`, six-digit
    colors, `hidden: true`, Remove icon, Use type default and
    `showCheckbox` remain unchanged.
-   Completion/reopen effects are now shorter and smoother, with the
    check path animated directly rather than combining a delayed long
    dash animation with a pronounced scale bounce. The deletion
    animation is intentionally unchanged from v1.20.0.
-   No workspace schema, model validator, data shape, cloud payload,
    storage key, sound asset/controller, font asset or external
    dependency changed. `LIFE_MOTION` and `prefers-reduced-motion` still
    gate the independent default-on Animated icons preference.
-   Validation: all inline JavaScript blocks and `service-worker.js`
    pass Node syntax checks; manifest JSON, HTML structure, embedded CSS
    and ZIP integrity pass. Synthetic checks verify all icon identifiers
    remain present, path segmentation retains the exact original path
    data, all sidebar destinations are queued, reduced-motion gating
    remains, deletion class/keyframes remain unchanged and the actual
    Model icon defaults/overrides/colors/hidden/checkbox data round-trip
    unchanged. Live browser rendering, deployed PWA updates, live
    Arianet sync and physical-device rendering remain unverified.

## v1.20.0 --- Animated SVG icons and typography (Batch 11)

-   Expanded the existing bundled SVG icon catalogue from 55 to 65
    entries. All previous icon names and path definitions remain
    available; the 10 additions are `trash`, `archive`, `restore`,
    `alert`, `calendarAlert`, `calendarClock`, `save`, `checkCircle`,
    `folder` and `bookmarkCheck`.
-   Added the `IconMotion` controller, exposed as
    `globalThis.LIFE_ICON_MOTION`. It provides short, one-shot effects
    for completion/reopen, project opening/navigation, deadline
    attention and explicit confirmation/destructive actions. Effects are
    queued or triggered by deliberate user actions; routine render
    cycles do not animate icons and no `MutationObserver` is used.
-   **Icon customization compatibility is a release invariant.**
    Workspace `settings.itemAppearance` remains the existing type-level
    defaults structure for `task`, `project`, `goal`, `reference` and
    `inbox`. Each canonical item retains the existing optional
    `iconAppearance: { icon?, color?, hidden? }` shape.
    `Model.validate()`, `itemIcon()` precedence, the searchable picker,
    system default selections, per-record overrides, preset/custom
    colors, Remove icon, Use type default, hidden-icon wrapper omission
    and completion-checkbox visibility are not replaced by the animation
    controller. The resolved icon is selected first; only then can a
    transient CSS class animate its SVG. Turning Animated icons off
    leaves the chosen icon static. No icon preference is migrated or
    erased.
-   Animated icons are enabled by default on new and existing
    installations. The independent path-scoped device-local key is
    `life.animated-icons.v1@<base-path>`; it is not workspace data,
    exported JSON or Arianet sync data. The controller requires the
    existing `LIFE_MOTION` system to allow motion and always respects
    `prefers-reduced-motion`. The general motion preference remains
    independently configurable.
-   Added Interface font options System default, Inter and Life Sans.
    Existing appearance preferences without a `font` field resolve to
    System default. Inter and Life Sans are locally bundled WOFF2
    subsets; license texts and font notes are in `fonts/`. The assets
    are listed in the service-worker app shell for offline
    installation/use. No CDN, third-party runtime package or build step
    was added.
-   Updated `LIFE_APP_VERSION` and service-worker `APP_VERSION` together
    to 1.20.0. Workspace schema remains v1. No change was made to
    `settings.itemAppearance`, record `iconAppearance`, backup JSON
    layout, Arianet payload/merge behavior, reminders, Web Push,
    reminder alarm audio, `LIFE_SOUND` or the sound cache namespace.
-   Validation: all eight inline JavaScript blocks and the service
    worker pass `node --check`; the manifest parses as JSON; the HTML
    parses with BeautifulSoup/lxml; both embedded stylesheets parse with
    `tinycss2`; all 65 icon identifiers resolve to SVG path data; all
    five one-shot animation classes are present; all four bundled WOFF2
    files parse with `fontTools` and their local URLs exist in the
    service-worker app shell; and the application/service-worker version
    markers match. Synthetic tests using the actual `Model.fresh()` /
    `Model.validate()` implementation confirm that all five type-level
    icon defaults, record-level icon/color/hidden overrides and
    type-level colors/checkbox settings survive unchanged, while invalid
    optional values are sanitized. Static/source checks also confirm the
    independent default-on animation preference, reduced-motion guards
    and preservation of the original icon resolver. Live browser
    interaction, GitHub Pages/service-worker update behavior, live
    Arianet sync and physical-device rendering were not exercised and
    remain deployment checks.

## v1.19.1 --- Welcome dashboard refinement (Batch 10 follow-up)

-   Replaced the Dashboard's former date / "Your workspace" / slogan
    hero with the time-aware welcome message. The old date/title/slogan
    block is no longer rendered on the Dashboard.
-   Added "Welcome message" to Dashboard → Customize. It is a normal
    dashboard visibility preference (`settings.zones.welcome`), enabled
    by default for existing and new workspaces through the existing
    settings-default merge. Hiding it removes the welcome area while
    keeping Customize accessible; the remaining dashboard panels retain
    their existing `zoneOrder` and render naturally without gaps.
-   Removed the welcome card's Dismiss button. Users show/hide the area
    through Dashboard → Customize, alongside other dashboard sections.
    Removed the duplicate visibility toggle from Settings → Appearance;
    that page retains interval, typing and jingle preferences.
-   Welcome initialization now waits until workspace settings are
    loaded, so a hidden welcome area does not trigger an opening jingle.
    Hiding the area cancels any pending welcome gesture handler;
    re-enabling it only starts a greeting if the configured reappearance
    interval is due. The jingle still waits for a real user gesture and
    uses the existing interface-sound path. Reminder delivery/alarm code
    is unchanged.
-   No workspace schema migration, new data model, external dependency,
    audio asset or cloud payload change. Existing workspace data
    defaults `zones.welcome` to true when the setting is absent. If the
    previous device-local Appearance preference explicitly disabled the
    welcome, that preference is migrated once to
    `settings.zones.welcome = false` so the user's prior choice is
    preserved. Dashboard panel ordering and `zoneOrder` are unchanged.
-   Version markers updated together to **1.19.1** in `LIFE_APP_VERSION`
    and the service worker cache namespace.
-   Validation: JavaScript syntax, service-worker syntax, manifest JSON,
    HTML structure, CSS parsing and ZIP integrity checked. Functional
    tests cover welcome visibility, Customize persistence, panel order
    preservation, no dismiss control, reappearance cadence, jingle
    gesture gating and cancellation when hidden. Real browser/PWA and
    physical-device verification remain separate deployment checks.

## v1.19.0 --- Welcome experience (Batch 10)

-   Added a time-aware welcome card at the top of the Dashboard. It uses
    local device time to select Good morning (05:00--11:59), Good
    afternoon (12:00--16:59), Good evening (17:00--21:59), or Welcome
    back (22:00--04:59), with a short matching message. The card is
    dismissible and does not block navigation or task access.
-   The welcome appears on first use and then no more frequently than
    the configured interval. The default is once every 24 hours;
    Settings → Appearance offers 6 hours, 12 hours, 24 hours, 48 hours
    or 7 days. The last-shown timestamp and preferences use a
    path-scoped device-local `life.welcome.v1` key; they are not stored
    in the workspace, exported JSON, or Arianet sync.
-   Added independent device-local controls for enabling the welcome,
    selecting its reappearance interval, enabling/disabling typing
    animation and enabling/disabling the opening jingle. The typing
    effect reveals the message at a restrained pace and respects
    `LIFE_MOTION` and the operating-system reduced-motion preference.
-   Routed the welcome jingle through the existing `LIFE_SOUND`
    controller using the bundled `COMSE_11.light_jingle.wav` asset and
    semantic event `app.welcome`. Playback is requested only after the
    first pointer or keyboard interaction, so opening/reloading the PWA
    does not attempt autoplay. The controller's existing global sound
    enabled/volume preferences remain authoritative. If the welcome is
    dismissed or disabled, its pending jingle is cancelled. No separate
    audio player or sound asset was added.
-   Kept ReminderEngine, browser alarms, NotificationDelivery, Web Push
    and reminder alarm audio unchanged. The welcome jingle uses the
    interface-sound path and does not call the alarm stop/start
    functions.
-   Added Welcome experience controls to Settings → Appearance. No
    workspace schema, workspace storage key, JSON backup shape, Arianet
    payload, cloud backend, service-worker sound cache namespace or
    runtime dependency changed. Updated `LIFE_APP_VERSION` and
    service-worker `APP_VERSION` together to 1.19.0.
-   Validation: all eight inline JavaScript blocks passed
    `node --check`; service-worker syntax passed; manifest JSON and CSS
    parsed; ZIP integrity passed. A Chromium synthetic-DOM suite
    verified the time-aware greeting, all four local-time buckets,
    typing completion, default 24-hour suppression, dismissal, custom
    6-hour reappearance, settings persistence, disabling the feature,
    reduced-motion immediate rendering, mobile layout without horizontal
    overflow and no browser runtime errors. A separate Chromium Web
    Audio test used the exact bundled WAV bytes and verified that a
    buffer source starts through the central `LIFE_SOUND` path after a
    user gesture. The execution environment blocked normal navigation to
    its local HTTP server (`ERR_BLOCKED_BY_ADMINISTRATOR`), so browser
    tests used a synthetic DOM fixture with a test-only localStorage
    shim and base-URL substitution. Deployed PWA update behavior, live
    Arianet sync, physical-device behavior and audible confirmation on a
    real device remain outstanding.

## v1.18.0 --- Toggle blocks, slash commands and find/replace

-   Added a normalized `toggle` node to the existing `RichDocument`
    adapter. It stores `attrs.title`, `attrs.open` and recursively
    normalized `content`; toggle content can contain any supported
    block, including nested toggles. Nesting is bounded by the adapter's
    existing depth and node-budget guards. View mode renders native
    expandable/collapsible `<details>` blocks; edit mode uses the same
    native contenteditable surface and existing autosave path. Toggle
    open/closed state is persisted in edit mode.
-   Added an extensible `documentBlockRegistry` for slash-command
    insertion. Typing `/` on an empty paragraph opens the menu; the
    toolbar also exposes the menu. Definitions provide an ID, label,
    hint and DOM factory. `registerDocumentBlock()` validates and adds
    future definitions. Current entries include paragraphs, H1--H3,
    bullet/numbered/check lists, quote, divider, toggle, table and code
    block. Existing dedicated toolbar commands are retained.
-   Added a Find and Replace panel with Find next, optional case
    matching and Replace all. Replace-all walks normalized structured
    content and updates inline text, toggle headings and code-block
    source while retaining marks and document structure. It currently
    matches within individual text runs; a search phrase split across
    separate differently formatted runs is not a single match.
-   Fixed RTL/LTR direction for bullet, numbered and checklist lists by
    preserving direction on list nodes and applying logical marker-side
    padding/alignment. Paragraph/heading direction remains supported.
-   Kept workspace schema version 1 and document schemaVersion 1. No
    storage key, cloud table, merge protocol, backend, external
    dependency or migration changed. New block nodes may be discarded by
    older app clients that edit and save the same document; upgrade all
    devices before editing toggle-containing documents and keep a
    backup.
-   Static checks: eight inline JavaScript blocks passed Node syntax
    checks; service-worker syntax passed; manifest JSON parsed; source
    ZIP integrity passed. A headless Chromium DOM fixture was attempted
    but the available Chromium process did not complete, so no browser
    interaction result is claimed. Live Arianet, deployed PWA,
    clipboard, responsive/mobile and physical PC/phone tests remain
    outstanding.

**Roadmap:** See Section 13 for the approved reprioritized
personal-workspace roadmap. The next proposed batch is Batch 13 --- Inbox and capture; it is not commissioned until the user
explicitly requests implementation. Batch 27 --- Embedded personal music
player --- is low priority and optional. Whiteboard canvas, embedded
websites and multiple simultaneous document windows remain deferred and
unscheduled.
