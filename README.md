# Life — Personal Workspace

## v1.21.2 — Batch 12 complete

This release combines the v1.21.0 editor work, two follow-up editor fixes, navigation and Dashboard settings. Next candidate is Batch 13 (Inbox and capture), pending a separate request.

- **Documents.** Native scrolling replaces the custom drag track in both window sizes. Clicking a line records its character offset and vertical position before rebuilding the editor. The sticky toolbar moves out of the way if it covers that line. Empty bullet deletion keeps neighboring rows together. View-mode Properties can update metadata while the text stays read-only. The first date is editable there. Use the full editor for multiple dates, reminders and repeats. The earlier heading toggle and Clear commands remain available. Completion checkmarks now draw through the end of the animation.
- **Navigation.** Browser Back steps through full screen, the dialog or mobile drawer, then visited pages. The editor checks pending changes before closing. At the initial page the browser or OS handles Back. The Life Area name opens the page and the chevron alone expands it. The sidebar shows the release number. Main section headings omit subtitles. Tasks retains area filtering and shared sorting. Projects without tasks omit empty progress. Note and Notes are display names for the existing `reference` type.
- **Dashboard.** Settings & backup → Dashboard controls visibility and panel order. Drag a grip or use its arrow keys. The greeting stays above capture whenever enabled. Appearance controls how often typing and the jingle replay. Hiding the greeting removes its space. Reordering other panels preserves hidden positions. No workspace schema, storage key, sync protocol or audio asset changes.
- **Verification.** Node syntax checks covered all eight inline scripts and the service worker. Synthetic tests with simulated DOM, history and storage covered Settings rendering, welcome timing, panel order, section navigation, property saves, project progress, caret offset compensation in both modes, empty list deletion and preference round trips. These checks do not measure actual browser layout. Browser startup was unavailable. Physical Android, installed PWA updates and live Arianet were not tested.
- **Device checks.** Drag the scrollbar in both modes, scroll by wheel, click midway through a wrapped or bold sentence and type. Check the character and screen position. Remove a middle bullet, save and reopen. Check Android Back with a document, drawer and multiple pages. Change panel order, toggle Welcome, reload and verify that appearance, sound and icon settings persist.

**Current application version: 1.21.2**\
**Application type:** Single-file HTML/CSS/JavaScript Progressive Web
App (PWA)\
**Hosting:** The project's existing GitHub Pages repository\
**Cloud backend:** Optional Arianet BaaS

Life is a local-first personal workspace for organizing life areas,
goals, projects, tasks and reference information. The same installable
PWA runs on desktop and mobile.

## Start here

-   **[Project Guide & AI Handoff](docs/PROJECT_GUIDE.md)** --- the
    living source for architecture, data, cloud synchronization, release
    history, limitations and the development workflow.
-   **[AI development rules](AGENTS.md)** --- permanent rules for
    changing the existing application safely.

## Product structure

-   Dashboard, Inbox and Calendar.
-   Life areas with independently configurable visibility for Goals,
    Projects, Tasks and Info Vault.
-   Flexible, unlimited Goal / Project / Task / Reference (Info Vault)
    hierarchy: any of these four item types can contain any other,
    including another item of the same type. Standalone records remain
    supported.
-   One universal Add item bar across Life Areas, global item sections,
    item detail pages and the record editor. The user chooses Goal,
    Project, Task or Info Vault (the Reference record type) after
    entering a title.
-   Mixed-type collapsible hierarchy trees, independent completion, and
    automatic task-based progress for Goals, Projects and Tasks with
    descendant Tasks.
-   Five-second Undo after permanent record deletion, restoring the
    original record, its parent/child hierarchy, linked-record
    relationships and stored position.
-   Shared sorting across Goals, Projects, Tasks and Info Vault:
    original order, updated/created date, title, deadline, scheduled
    date, priority and completion state. Sort preferences are saved in
    workspace settings and follow existing cloud synchronization.
-   Four main record sections: Tasks, Projects, Goals and Info Vault
    (references).
-   Repeat-enabled Tasks, Projects, Goals and Info Vault references;
    recurrence advances a selected date entry on the same record.
-   Unified multi-date scheduling for all item types, with one date/time
    editor and per-date deadline flags. Five-minute time choices are
    available without splitting an item into duplicate records.
-   Existing records open in a clean, read-only viewing mode; enter
    editing by selecting Edit or clicking the title/description area.
    New records open directly in editing mode.
-   Full-screen viewing and writing mode expands the record workspace to
    the full app viewport; Escape exits full-screen before closing the
    editor.
-   System-wide default icons for Task, Project, Goal, Reference and the
    Inbox item box, with 65 bundled SVG shapes, custom colors or no
    icon; optional completion-checkbox visibility remains configurable
    for completable types. Each individual record can override its type
    default from the clickable icon beside its title, using a searchable
    icon picker, preset/custom colors, Remove icon and Use type default.
    Hidden icons are omitted from row markup so titles shift into the
    freed space; explicit per-record icon overrides also remain visible
    on nested subtask rows. v1.20.0 added the first semantic SVG
    effects; v1.20.1 refines this into a shared interaction animation
    for every bundled icon, including individually customized record
    icons. Sidebar destinations (Dashboard, Inbox, Calendar, Goals,
    Projects, Tasks, Info Vault and Settings) animate their own SVG
    elements; folder paper, task check, goal target, calendar page and
    settings gear have subtle shape-specific cues. v1.20.2 adds Subtle,
    Normal and Expressive levels (the first preserves v1.20.1; the
    others increase movement and duration) with a live preview.
    Completion is smoother and shorter; deletion remains unchanged. No
    icon selection, custom color, hidden state or override precedence is
    changed. Animated icons can be disabled to keep the same SVGs
    static. Complete/Reopen remains available when a checkbox is hidden.
-   Rich documents and notes attached to records, including nested
    expandable/collapsible toggle blocks, a slash-command block
    insertion menu, and find-and-replace. RTL/LTR direction also applies
    to bullet and numbered list markers and indentation.
-   Reminders, alert history and notification settings inside Settings &
    backup.
-   Optional server-side Web Push reminders, including when the Life PWA
    is closed, with per-device registration in Settings & backup.
-   JSON workspace export and restore.
-   Optional Arianet account sign-in and cross-device workspace
    synchronization.
-   Device-local Light/Dark themes, accent colors, a font selector
    (System default, bundled Inter or bundled Life Sans), animated-icon
    and general motion settings, and interface-sound controls. Font
    assets are cached for offline use; appearance preferences remain
    device-local.
-   A persistent, optional Dashboard greeting with interval-based typing and an
    opening jingle routed through the existing interface-sound
    controller. Welcome preferences are saved on the current device;
    sound waits for a user gesture and respects the global sound
    preference.

## Reprioritized development roadmap

**Current baseline: v1.21.2.** This is a private, single-user,
local-first productivity workspace with a long-term goal of becoming a
central life hub. Convenience, usability, reliable functionality and
personal organization take priority over decorative or entertainment
features.

Roadmap entries are planning only. A batch requires explicit user
commissioning before implementation. The order below is the approved
priority sequence; closely related work may be combined when it remains
testable.

### Completed

-   Batches 1--9: foundational fixes, manual arrangement, date/time
    experience, hierarchical records, safe deletion, unified sorting,
    item viewing, rich editor and item appearance.
-   Batch 10: welcome experience (v1.19.0), Dashboard refinement
    (v1.19.1).
-   Batch 11: visual/typography and animated SVG refinements
    (v1.20.0--v1.20.3); settings hotfix v1.20.4, tested and confirmed by
    the user.

### P0 --- Essential corrections and usability

  ---------------------------------------------------------------------------------
                  Batch Scope            Main outcomes
  --------------------- ---------------- ------------------------------------------
                 **12** Core usability (delivered)   Fix document scrollbar dragging, editor
                        and maintenance  caret continuity, complete Clear formatting
                                         behavior, H3 sizing bug, view-mode property
                                         controls, completion animation smoothness,
                                         Android Back, sidebar Life Area
                                         click/expand behavior, redundant
                                         subtitles/project dropdown/empty progress
                                         message; rename visible Reference/Info
                                         Vault to Note/Notes without changing
                                         stored identifiers; show version in
                                         sidebar; move Dashboard customization into
                                         Settings; fix welcome visibility while
                                         preserving panel order.

                 **13** Inbox and        Reduce clicks when assigning Inbox
                        capture workflow properties; expose common processing
                                         actions; support per-item completion
                                         enable/disable for Inbox; preserve
                                         canonical records and make
                                         capture-first/organize-later fast.

                 **14** Item management  Per-record completion toggle distinct from
                        and hierarchy    checkbox visibility; suppress
                                         Complete/Reopen when completion is
                                         disabled; hide completed records without
                                         deleting them; detach parent-child links
                                         safely; show clickable child
                                         links/icons/names in parent document;
                                         consolidate item properties in one
                                         organized popup.

                 **15** Recurrence and   Add dated occurrence history for recurring
                        scheduling       Tasks; completed occurrences remain
                        overhaul         visible in history; next occurrence
                                         reappears when due/approaching; define
                                         missed/skip/reschedule/timezone/reminder
                                         behavior; add custom weekly recurrence
                                         with any weekday combination while
                                         preserving existing recurrence.

                 **16** Life Area        Grid/list view switch; useful sorting and
                        organization and filtering; optional area background
                        review           colors; restore/improve review indicators
                                         so meaningful item changes make an area's
                                         review due and Dashboard attention
                                         updates.
  ---------------------------------------------------------------------------------

### P1 --- Core productivity and workspace organization

  -----------------------------------------------------------------------
                       Batch Scope                Main outcomes
  -------------------------- -------------------- -----------------------
                      **17** Navigation,          Configurable sidebar
                             dashboard and        sections and Life
                             workspace            Areas; back/forward
                             customization        navigation history with
                                                  Android/browser Back
                                                  integration; external
                                                  app/website shortcut
                                                  launcher; richer
                                                  Dashboard customization
                                                  and optional seasonal
                                                  presets.

                      **18** Work and University  Reusable Life Area
                             workspace            template using existing
                                                  records: subjects as
                                                  Projects/Goals,
                                                  assignments/exams as
                                                  Tasks,
                                                  professors/course
                                                  details/lecture notes
                                                  as Notes or rich
                                                  documents. Investigate
                                                  optional custom
                                                  properties without
                                                  introducing unnecessary
                                                  core item types.

                      **19** Productivity tools   Optional Pomodoro/focus
                                                  timer and countdown;
                                                  optional Eisenhower
                                                  Matrix that links
                                                  existing canonical
                                                  records rather than
                                                  duplicating Tasks.

                      **20** Habit tracker        Dashboard habit
                                                  checkboxes with
                                                  name/icon and
                                                  weekly/monthly/yearly
                                                  views; link habits to
                                                  existing recurring
                                                  Tasks; display dated
                                                  occurrence history
                                                  without creating
                                                  duplicate Tasks.
                                                  Depends on Batch 15.
  -----------------------------------------------------------------------

### P2 --- Life-hub expansion

  -----------------------------------------------------------------------
                       Batch Scope                Main outcomes
  -------------------------- -------------------- -----------------------
                      **21** Personal trackers    User-defined metrics
                             and mood diary       (weight, expenses,
                                                  measurements, etc.)
                                                  with dated entries and
                                                  automatically updated
                                                  line charts; optional
                                                  daily emoji mood diary
                                                  and history.

                      **22** Personal statistics  Private useful
                             and insights         insights: app visits,
                                                  interactions,
                                                  most/least visited
                                                  records and Life Areas,
                                                  completed Tasks/habits,
                                                  trends and activity
                                                  summaries. Depends on
                                                  relevant history from
                                                  Batches 20--21.

                      **23** Document and         Preset document
                             personal workspace   backgrounds, optional
                             customization        header image/style,
                                                  larger document icon,
                                                  background colors,
                                                  switchable
                                                  toolbar/slash-command
                                                  formatting interface
                                                  using the same
                                                  RichDocument commands,
                                                  personal profile panel
                                                  and optional profile
                                                  picture.
  -----------------------------------------------------------------------

### P3 --- External integrations and optional features

  ---------------------------------------------------------------------
                        Batch Scope                Main outcomes
  --------------------------- -------------------- --------------------
                       **24** Weather integration  Select a city;
                                                   toggleable Dashboard
                                                   weather widget;
                                                   documented API,
                                                   refresh timestamp,
                                                   units and
                                                   offline/error
                                                   states. Provider
                                                   must be investigated
                                                   for accessibility,
                                                   privacy, CORS,
                                                   authentication, rate
                                                   limits and cost.

                       **25** Automatic calendar   Investigate a
                              integration          provider (Google
                                                   Calendar is a
                                                   candidate); begin
                                                   with a defined
                                                   one-way sync before
                                                   considering two-way
                                                   sync; secure
                                                   OAuth/token
                                                   handling, duplicate
                                                   prevention, timezone
                                                   and conflict
                                                   resolution.

                       **26** Farsi localization   Complete Persian
                                                   translation and RTL
                                                   treatment across the
                                                   application, bundled
                                                   Persian font,
                                                   localized
                                                   numbers/dates and
                                                   mixed-direction
                                                   content; Persian
                                                   calendar can be
                                                   separately scoped.

                       **27** Embedded personal    Low-priority
                              music player         optional vinyl-style
                                                   player with local
                                                   audio import,
                                                   playlists, looping,
                                                   volume,
                                                   minimized/expanded
                                                   modes, offline
                                                   playback and
                                                   persistence through
                                                   navigation. Use
                                                   IndexedDB or
                                                   suitable binary
                                                   storage; keep
                                                   separate from
                                                   `LIFE_SOUND` and
                                                   reminder alarms.
  ---------------------------------------------------------------------

### Deferred --- not scheduled

These ideas are intentionally recorded but excluded from the active
batch sequence. They require a new explicit request before
implementation: - AFFiNE/Miro-style whiteboard or infinite knowledge
canvas with connected arrows. - Loading external websites/web apps
inside Life. - Multiple simultaneous document windows or split
workspace.

### Important dependencies and engineering constraints

-   Batch 15 recurrence/dated occurrence history must precede Batch 20
    habit tracking.
-   Batch 13 Inbox processing and Batch 14 item completion/hierarchy
    behavior should be stable before building dependent productivity
    features.
-   Batch 14 navigation foundations should precede adding many optional
    sidebar/dashboard destinations.
-   Batch 21 tracker/mood data design should precede Batch 22 analytics.
-   Keep one canonical record: habit tracker, Eisenhower Matrix,
    University views and dashboard panels should link to existing
    records rather than duplicate Tasks.
-   Preserve local-first/offline behavior, workspace schema v1, JSON
    export/restore and Arianet compatibility. Assess `Model.fresh()`,
    `Model.validate()`, local persistence, cloud merge and legacy
    defaults before persistent model changes.
-   Use IndexedDB or appropriate binary storage for
    music/profile/document images; do not put large blobs in
    localStorage or synchronized workspace JSON without an explicit
    design.
-   Keep optional panels user-toggleable. Avoid cluttering the default
    workspace.
-   Never embed API secrets in the static GitHub Pages client.
    Investigate external service availability, privacy, CORS, auth, rate
    limits, cost and offline fallback first.
-   Reuse existing `Model`, `RichDocument`, `LIFE_SOUND`, `LIFE_MOTION`
    and rendering patterns. No framework migration or architectural
    rewrite is implied.
-   Clearly distinguish automated tests from real-browser, deployed-PWA,
    live Arianet and physical-device verification.

**Next proposed batch:** Batch 13 — Inbox and capture workflow.

For the full specifications, acceptance expectations, risks,
dependencies, bug backlog and deferred ideas, read
`docs/PROJECT_GUIDE.md`, Section 13.

## v1.8.0 capabilities

-   Inline quick-add bars on Tasks, Projects, Goals and Info Vault,
    replacing redundant top-right creation buttons.
-   Consistent filter tabs across the four main sections. Tasks,
    Projects and Goals support active/completed and date-based filters;
    Info Vault supports all, active and completed references.
-   Checkboxes for Tasks, Projects, Goals and References, with a
    distinct type icon beside each checkbox. Completed projects and
    goals reopen to their previous status.
-   A direct item-type choice menu that removes the extra nested
    dropdown interaction.
-   New Calendar entries are created as scheduled tasks.
-   Obsolete types (Calendar event, Recurring activity, Interest /
    possibility and Milestone) are no longer offered for new records.
    Existing records of those types are preserved in workspace data and
    backups; they are not silently deleted or rewritten.

## v1.8.1 capabilities

-   Redesigned every item-property control: the property name appears as
    a small descriptor above a separate, consistently sized selection
    button, with responsive grid layout to prevent long values from
    pushing controls off-screen.
-   Added the existing None / Low / Medium / High priority selector to
    Tasks, Projects, Goals and References.
-   Extended the existing daily, weekly, monthly and custom repeat rules
    to Projects, Goals and References as well as Tasks. Non-task items
    repeat from their due/review date; completing an occurrence advances
    that date on the same record, restores a Project/Goal's previous
    status, or reopens a Reference.
-   Added a Review date property to References so reference recurrence
    has an explicit date anchor.
-   Preserved workspace schema version 1 and existing task recurrence
    behavior; no database migration or new runtime dependency is
    required.

## v1.8.2 capabilities

-   Compact the item-property strip into one horizontal row, with
    substantially smaller controls and responsive sizing across desktop
    and mobile.
-   Replace the nested native dropdowns for Status and Priority with
    direct in-popover choice lists, matching the existing item-type
    selector and removing the extra interaction.
-   Remove the More / Properties control and introduce a dedicated Links
    control for selecting related life areas and records.
-   Move the Needs attention toggle into the Status control while
    retaining the existing `flag` data field and attention-engine
    behavior.
-   Keep Project/Goal desired-outcome and manual-progress fields
    available inline, and retain legacy recurring-activity settings in
    their Repeat control.
-   Preserve the existing workspace schema, record relationships,
    reminders and recurrence behavior; no database migration or new
    runtime dependency is required.

## v1.8.4 capabilities

-   Reworked record-editor property controls to use content-sized
    buttons instead of seven equally wide columns. Property values use
    the application's normal 13px control typography, descriptors use
    10px muted text, and the compact controls retain a single row on
    desktop. Narrow screens use a readable two-column layout rather than
    shrinking text to an unusable size.
-   Preserved the sidebar's manually selected scroll position across
    full rerenders, navigation, settings changes and collapse/expand.
    The saved position survives temporary browser clamping while the
    sidebar is collapsed and is restored when it can scroll again.
-   No workspace schema, local-storage key, Arianet data format,
    reminder behavior, or record relationship format changed.

## v1.9.0 capabilities

-   Added a live 12-hour clock timeline to the right sidebar, centered
    on the current local system time with six hours before and after.
    Timed calendar entries are positioned on the timeline; the fixed NOW
    marker stays centered while time labels and entries advance smoothly
    behind it.
-   Added the same live timeline as a dedicated Calendar view. The Today
    button now switches to this live view and sits beside Month, Week
    and Agenda.
-   Added previous/next month navigation to the right-sidebar mini
    calendar. Selecting a date still opens that date in the main
    Calendar.
-   Kept the existing reminder engine and delivery path unchanged.
    Reminders continue to be checked independently of the timeline,
    including when the timeline is not visible.
-   Date-only entries without a specific time are not assigned an
    invented clock position; they remain available in the calendar and
    Next on your calendar list. No workspace schema or cloud data format
    changed.

## v1.9.1 capabilities

-   Fixed the mobile right-sidebar live clock being hidden by the
    navigation sidebar's `.sidebar { display: none; }` responsive rule.
    The sidebar clock now uses the dedicated `live-clock-sidebar`
    presentation class, while retaining `data-live-kind="sidebar"` for
    its refresh behavior.
-   Updated the live-timeline track selectors to use the dedicated class
    on desktop and mobile. The main Calendar live view, mini calendar,
    Next on your calendar list, and reminder engine are otherwise
    unchanged.
-   No workspace data, schema, local-storage key, Arianet
    synchronization, or reminder-delivery behavior changed.

## v1.12.0 capabilities

-   Replaced type-specific quick-add controls with one universal **Add
    an item... / Add item** bar. After entering a title, the user
    chooses Goal, Project, Task or Info Vault (the Reference record
    type) from a contextual menu.
-   Integrated the same universal bar into Life Area overview pages,
    Life Area subsections, global Goals / Projects / Tasks / Info Vault
    pages, individual item hierarchy pages and the record editor. The
    old single-type top-right Add action on Life Area overview pages is
    removed.
-   Generalized structural parent-child relationships: any Goal,
    Project, Task or Info Vault (the Reference record type) may contain
    any other of those four types, including same-type nesting such as
    Goal → Goal and Project → Project. Standalone records remain
    supported. Inbox and legacy record types remain outside the
    universal hierarchy picker.
-   Child records created inside an item receive `parentId` and inherit
    the parent's life-area context through its ancestors. Area-level
    additions receive the current area's `areaIds`. Records remain
    canonical; contextual views render the same record without
    duplication.
-   Goal, Project, Task and Reference (shown as Info Vault in the type
    menu) detail pages display mixed-type child hierarchies. Global and
    Life Area type sections render matching-type roots with their
    descendant trees. Collapse controls appear for any item with visible
    child items.
-   Reused the existing task-progress index so Goals, Projects and Tasks
    calculate progress from descendant Tasks even when other item types
    appear between them in the hierarchy. A Task added directly under a
    Task remains date-less by default, preserving the previous subtask
    behavior; ordinary new Tasks retain the existing today-date default.
-   The universal Add control is a non-form control group inside the
    record editor, avoiding invalid nested forms. An unfinished title in
    the Add item field prevents Save & close / close / navigation from
    silently discarding it; the user must choose a type or clear the
    field.
-   Workspace schema remains version 1. `parentId` and `relatedIds`
    retain separate meanings. No Arianet table, RLS policy, SQL
    function, Web Push dispatcher, cloud merge format, local-storage key
    or runtime dependency changed. `LIFE_APP_VERSION` and service-worker
    `APP_VERSION` are both 1.12.0.

## v1.12.1 hotfix

-   Fixed a CSS stacking-context conflict in the record editor: the
    universal Add item bar no longer creates a higher stacking layer
    than the item-property strip. Status, Dates, Priority, Repeat,
    Reminder and Links popovers can now render above the Add item bar as
    intended.
-   Kept the quick-add type menu independently layered so it can still
    appear above surrounding content when opened. No property-menu
    behavior, creation logic, hierarchy rules or record data changed.
-   No workspace schema, localStorage key, Arianet synchronization,
    reminder/Web Push behavior or runtime dependency changed. Updated
    `LIFE_APP_VERSION` and service-worker `APP_VERSION` together to
    1.12.1 so deployed clients receive the CSS fix.
-   Validation: all inline JavaScript blocks and the service worker
    passed syntax checks; CSS parsing passed; ZIP integrity passed; a
    Chromium stacking-context fixture verified that the editor property
    strip is layered above the quick-add container while the quick-add
    menu retains its own elevated layer. Live Arianet, deployed PWA and
    physical-device verification remain outstanding.

## v1.13.0 --- Safe deletion & unified sorting

-   Added a five-second Undo action after permanent record deletion. The
    temporary snapshot preserves the deleted record's ID and original
    position, direct children, parent context and related-record links.
    Undo restores the original relationships, updates timestamps so the
    existing Arianet tombstone logic clears the deletion marker, and
    queues synchronization through the normal local-first path.
-   The Undo stack supports multiple quick deletions in
    last-in-first-out order; each deletion has its own five-second
    expiry. The snapshot is intentionally in-memory only and does not
    survive a page reload. Workspace reset and backup restore clear any
    pending Undo snapshots.
-   Added a shared sorting control for global Tasks, Projects, Goals and
    Info Vault; Life Area overview sections and subsections; and child
    lists on individual item pages. Options include original order,
    recently/least recently updated, newest/oldest created, title
    A--Z/Z--A, deadline soonest/latest, scheduled soonest/latest,
    priority high/low and incomplete/completed first. Missing dates sort
    after dated records. Original order is the existing stored order,
    not a manual drag-order feature.
-   Persisted per-type sort preferences in optional
    `settings.sortOrders` for Goal, Project, Task and Reference. The
    workspace validator supplies defaults for older backups and rejects
    unknown modes. Preferences use the existing settings cloud-sync
    path; schema version remains 1.
-   The negative deletion-warning sound now plays before record-delete,
    life-area-delete and workspace-reset confirmations. Restoring a
    backup is not a deletion and does not play the warning.
-   No Arianet schema, SQL, Cron, webhook, Edge Function, Web Push or
    reminder-delivery changes; no local-storage key change, workspace
    schema-version bump or new runtime dependency.
-   Validation: all eight inline JavaScript blocks and the service
    worker passed Node syntax checks; CSS parsing passed; Model
    validation/defaulting and sorting comparators passed Node VM tests;
    deletion snapshot/undo tests verified nested parent restoration,
    related links, original IDs, cloud tombstone removal and the
    five-second expiry value; destructive-action sound wiring was
    checked. Headless Chromium interaction tests could not run because
    browser navigation to local/file test pages was blocked by the
    execution environment. Live Arianet sync and physical-device testing
    remain outstanding.

## v1.13.1 hotfix --- Deletion warning audio

-   Integrated the user-supplied
    `COMSE_02.before_deletion_negative_warning_popup.wav` asset at
    `sounds/COMSE_02.before_deletion_negative_warning_popup.wav` and
    retained it in the deployment package.
-   Versioned the warning audio URL (`?v=1.13.1`) and rotated the
    service-worker's independent sound cache from `sounds-v1` to
    `sounds-v2`. This prevents a previously cached response under the
    same filename from masking the current bundled audio.
-   Kept deletion audio inside the centralized `LIFE_SOUND` controller,
    respecting the device-local interface-sound enable switch and master
    volume. The warning's internal mix level was raised modestly so the
    short 0.424-second effect is easier to hear.
-   Replaced blocking native confirmations for permanent record deletion
    and workspace reset with the app's non-blocking confirmation dialog.
    Life Area deletion already used this dialog. The warning is
    triggered as the prompt opens, giving the browser time to load and
    play the audio before the user confirms. Backup restore and Archive
    remain excluded.
-   Improved audio error reporting and avoided resetting `currentTime`
    before the media element has metadata. The warning no longer
    silently falls back to the generic click sound if its own asset
    fails.
-   No workspace schema, storage key, Arianet backend, Web Push,
    reminder logic or external runtime dependency changed. Updated
    `LIFE_APP_VERSION` and service-worker `APP_VERSION` together to
    1.13.1.
-   Validation: all eight inline JavaScript blocks and service-worker
    syntax checked with Node; CSS and manifest parsing checked; the
    supplied WAV was validated as mono 44.1 kHz PCM16 audio (0.424
    seconds) and its SHA-256 matched the packaged asset; a Node VM test
    verified the centralized event-to-asset mapping and versioned URL;
    static checks verified all three destructive confirmation flows use
    the warning before confirmation. Interactive browser audio and live
    deployed PWA behavior could not be verified because the execution
    environment blocked local browser navigation; verify the sound on
    the deployed site with Interface sounds enabled.

## v1.13.2 hotfix --- Deletion warning playback

-   Fixed the underlying playback-path inconsistency left by v1.13.1:
    the deletion warning was explicitly routed through a standalone
    `HTMLAudio` element while every other sound used the centralized Web
    Audio buffer pipeline. The application's pointer/keyboard
    sound-unlock handler resumes `AudioContext`, but did not explicitly
    unlock that separate media element.
-   Removed the deletion-warning special case. When Web Audio is
    available, the warning now uses the same `fetch` → `decodeAudioData`
    → `AudioBufferSourceNode` → gain pipeline as click, creation,
    confirmation and completion sounds. The warning is included in
    `prepare()` preloading instead of being excluded.
-   Preserved the device-local sound enable switch, volume setting,
    per-sound gain, short duplicate-play cooldown and
    warning-before-confirmation timing. If Web Audio is unavailable or
    cannot load/decode/start the sound, the controller falls back to
    HTMLAudio for the same warning asset; it no longer substitutes a
    generic click for a failed deletion warning.
-   Bumped the warning asset URL version to `?v=1.13.2` and rotated the
    service-worker sound cache from `sounds-v2` to `sounds-v3`, ensuring
    previously cached responses are not reused. The exact user-supplied
    WAV remains at
    `sounds/COMSE_02.before_deletion_negative_warning_popup.wav`.
-   Permanent record deletion, Life Area deletion and workspace-reset
    confirmation continue to trigger the warning when their non-blocking
    in-app confirmation opens. Archive and backup restore remain
    excluded. No workspace data, schema, localStorage key, Arianet
    backend, Web Push, reminder logic or runtime dependency changed.
-   Validation: all eight inline JavaScript blocks and service-worker
    syntax checked; CSS and manifest parsed; exact bundled WAV SHA-256
    verified; sound registry/event mapping, URL/cache versions and all
    three destructive-flow call sites checked. A real Chromium run using
    the actual supplied WAV bytes verified browser `AudioContext`
    resume, WAV decode (44.1 kHz, 0.424 seconds) and buffer-source start
    from a user click. The execution environment blocks local HTTP/file
    navigation, so full deployed-PWA service-worker and live
    audible-device verification remain user-side checks.

## Design and deployment principles

-   **Local-first:** save on the device first; cloud synchronization is
    optional.
-   **Offline-capable:** the service worker caches the application shell
    and optional sound assets, while workspace data remains in local
    storage.
-   **One application:** desktop and mobile use the same source and
    deployment URL.
-   **Data safety:** preserve existing records and relationships; export
    a JSON backup before storage-related changes.
-   **Minimal maintenance:** retain the current vanilla JavaScript
    architecture and one GitHub repository unless a concrete need
    justifies a change.

There is no npm install, build command or third-party JavaScript CDN
requirement. `index.html` is both the application source and the served
page. `service-worker.js` controls application-shell caching and update
prompts.

For each release, start from the latest complete repository, replace
only the files supplied for that release at their existing paths, and
commit them to the existing main branch. The release package includes
the modified application files, updated `README.md` and
`docs/PROJECT_GUIDE.md`, and the permanent `AGENTS.md` development
rules. Include only files actually changed or required for the release.
Do not upload personal workspace exports, credentials, backups or
unrelated files.

Keep the application version marker in `index.html` and `APP_VERSION` in
`service-worker.js` aligned when the application shell changes. Do not
bump versions or touch unrelated files for documentation-only or
non-versioned changes.

## Security

Never commit personal workspace exports, passwords, authentication
tokens, Arianet Service Keys or Secret Keys. Browser code may use only
the Arianet Publishable Key or Anon Key, with Row Level Security
enabled. See the Project Guide for the exact integration contract and
setup notes.

## v1.10.0 capabilities

-   Added per-device Web Push registration in Settings & backup →
    Reminders & alerts. Each browser/PWA installation links its Push API
    subscription to the signed-in Arianet account using the existing
    authenticated client and Row Level Security.
-   Added service-worker `push` event handling so server-sent reminders
    display as system notifications while Life is closed; notification
    clicks continue to route back into Life and the related item.
-   Kept the existing in-app alarm, browser reminder tick, local-first
    workspace, cloud synchronization, and workspace schema unchanged.
    The VAPID public key is the only push key included in browser code;
    private keys and webhook secrets remain server-side.
-   Requires the Arianet Web Push backend migration, dispatcher
    Function, Database Webhook and five-minute Cron job to be
    configured, plus a separate registration on each device. Actual
    device delivery still requires user-side testing.

## v1.10.1 capabilities

-   Fixed Live Clock cards for items with identical scheduled times:
    they now stack vertically instead of covering one another, while
    each card remains independently clickable. Stacks are kept within
    the visible timeline bounds.
-   Restored the Delete action in the mobile item editor footer. Archive
    remains hidden on narrow screens to keep the footer compact.
-   No workspace schema or data migration, Arianet change, Web Push
    change, reminder-engine change or new runtime dependency. Updated
    the app and service-worker versions together to refresh the
    application shell.

## v1.10.2 capabilities

-   Added drag-and-drop life-area ordering in the sidebar, Manage Life
    Areas list and dashboard Life Overview. The order stays consistent
    across all three views.
-   Added drag-and-drop ordering for dashboard panels while retaining
    the existing show/hide controls. Hidden panels keep their relative
    positions when visible panels are rearranged. Dashboard resizing is
    not included.
-   Drag handles support mouse and touch input; keyboard users can focus
    a handle and use the arrow keys to move an area or panel.
-   Added backward-compatible `settings.areaOrder` and
    `settings.zoneOrder` preferences. Life-area ordering follows the
    existing workspace synchronization path; no workspace schema-version
    migration, Arianet backend change or runtime dependency is required.
    Updated the app and service-worker versions together.

## v1.10.3 capabilities

-   Replaced separate deadline date, deadline time and scheduled date
    controls with one Dates property popover. Each record can carry
    multiple date entries, each with a date, optional time and an
    independent deadline flag.
-   Date entries are scheduling tags on one canonical item, not
    duplicated items. Calendar, Agenda, Upcoming and Live Clock views
    project each distinct date/time entry; completing or closing the
    item removes all its appearances from active scheduling views.
-   Exact duplicate date/time entries on the same item are merged. If
    either duplicate is marked as a deadline, the merged entry remains a
    deadline.
-   Time choices use five-minute increments, with a no-specific-time
    option. Existing times that do not fall on a five-minute boundary
    are preserved as legacy choices rather than silently rounded.
-   Legacy `due`, `dueTime`, `scheduled`, `nextDate` and `time` values
    are normalized into the optional `dates` array by the workspace
    validator. Compatibility mirrors are retained for older consumers;
    workspace schema version remains 1 and no Arianet table migration is
    required for the app data model.
-   Repeat rules now point to one selected date entry and advance that
    entry on completion; other dates remain attached to the same record.
    Reminder definitions keep their existing server-compatible `due` /
    `scheduled` anchors plus an additive `dateId`, while the browser
    ReminderEngine resolves the exact selected date.
-   **Web Push backend caveat:** the existing Arianet SQL dispatcher has
    not yet been updated to resolve reminder `dateId` values across
    multiple date entries. Its compatibility mirrors represent only the
    first deadline and first non-deadline date per record.
    In-page/browser reminders resolve every selected date correctly;
    closed-browser Web Push for additional dates of the same anchor
    category requires a follow-up update to
    `public.dispatch_due_life_reminders()`.
-   Updated `LIFE_APP_VERSION` and service-worker `APP_VERSION` together
    to 1.10.3. No new runtime dependency, workspace schema-version bump
    or database table migration.

## v1.10.4 hotfix

-   Fixed record-editor JavaScript errors in both `formRecord()` and
    `saveRecordDraft()`: their record drafts are now declared with `let`
    because legacy date-field synchronization reassigns them.
-   This restores date-property chip refresh, automatic local saving,
    Save & close, the close button and Escape handling after date edits.
    Removing a Task's default scheduled date now persists as an empty
    `dates` array instead of leaving the old date visible.
-   Successful local saves again reach the existing cloud-sync queue;
    cloud synchronization remains deferred until the record editor
    closes.
-   No workspace schema, localStorage key, Arianet backend, merge
    behavior or runtime dependency changes. Updated the app and
    service-worker versions together to 1.10.4.

## v1.11.0 capabilities

-   Added optional Goal → Project → Task hierarchy using a
    backward-compatible `parentId` field. Goals can contain Projects,
    Projects can contain Tasks, and Tasks can contain unlimited nested
    subtasks; standalone records remain supported.
-   Goal and Project detail views now show their child records, while
    Task lists and Project views render nested subtasks with smaller
    indented rows. Every task and subtask has an independent completion
    checkbox and an inline **+ Add subtask** composer.
-   Contextual Add actions create the correct child type. Inline-created
    subtasks are normal Task records and start without a default date;
    ordinary new Tasks keep the existing today-date behavior.
-   Project progress is calculated automatically from completed
    descendant Tasks, including nested subtasks. Projects with no tasks
    show no percentage. Project desired-outcome/manual-progress editing
    is removed; legacy values are retained in stored records. Goal
    outcome/manual progress remains available.
-   The Model safely normalizes parent references, prevents
    invalid/self/cyclic hierarchy links, and promotes unambiguous legacy
    Task → Project links while preserving their original related-record
    links. Deleting a parent preserves its children and promotes them
    when the new parent type permits it.
-   Parent relationships follow the existing local-first persistence,
    JSON backup/restore and Arianet workspace synchronization. Workspace
    schema remains version 1; no Arianet backend/Web Push change,
    database migration or new runtime dependency is required.
-   Updated the app and service-worker versions together to 1.11.0.

## v1.11.1 capabilities

-   Added compact expand/collapse controls beside Tasks and nested
    subtasks that have children. Collapsing a task hides its entire
    descendant subtree; each nested Task with children has its own
    independent control. Tasks without subtasks do not display a
    control.
-   Removed the always-visible `+ Add subtask` action from task lists.
    Subtask creation is now available from the Task editor, where the
    composer appears only when requested and stays open/clears after
    each addition for quick entry. Enter submits; Escape or Cancel
    dismisses and clears the composer. Save & close prevents
    accidentally discarding a typed but unadded subtask.
-   Replaced Goal desired-outcome and manual-progress editing with
    automatic progress based on completed descendant Tasks. The same
    calculation now applies to Projects and to Tasks that contain
    subtasks, counting nested Tasks recursively. Progress appears in
    list rows, record details and the editor where applicable.
-   Existing Goal `outcome` and `progress` values are preserved in
    stored records and backups for compatibility, but are no longer
    displayed or used in progress calculations.
-   Collapse state is temporary UI state and resets to expanded after a
    full reload. No workspace schema-version change, local-storage key
    change, Arianet backend/Web Push change, database migration or new
    runtime dependency. Updated `LIFE_APP_VERSION` and service-worker
    `APP_VERSION` together to 1.11.1.

## v1.14.0 capabilities --- Item viewing and appearance

-   Existing records now open in a default read-only viewing mode. The
    title and description/content areas are deliberate entry points into
    editing, and an explicit Edit control is available. New records open
    directly in edit mode so a newly created draft can be titled and
    written immediately.
-   Viewing mode presents item properties as read-only summaries; it
    does not instantiate the editable property popovers, title input or
    `contenteditable` surface. Entering edit mode rebuilds the same
    record editor with the existing property controls and
    structured-document adapter. View-mode close/cancel paths do not
    call the form parser or attempt a draft save.
-   Added a Full screen / Exit full screen control to the record editor
    header. It expands the document dialog to the application viewport
    for both viewing and editing; Escape exits full-screen first without
    closing the record. The full-screen state is retained when switching
    between view and edit modes during the same open session.
-   Added workspace-level `settings.itemAppearance` defaults for all
    stored item types, including preserved legacy types. Each type can
    select from the built-in SVG icon library and either use the current
    theme color or select a custom hex color. Item-type icons use the
    shared `itemIcon()` renderer in rows, editor identity, navigation,
    life-area pillars, quick-add choices and type selectors.
-   Added optional completion-checkbox visibility for completable types
    (Task, Project, Goal, Reference and preserved legacy Event/Milestone
    records). Hiding a checkbox does not remove completion state or
    behavior: the list row displays a separate Complete/Reopen action,
    and the item viewing screen also offers Mark complete/Reopen.
    Non-completable types do not show an irrelevant checkbox setting.
-   `settings.itemAppearance` is normalized by `Model.validate()`,
    included in fresh workspaces and JSON backups, and uses the existing
    workspace-settings cloud synchronization. Old schema-v1 backups
    without this optional object receive safe defaults. No workspace
    schema-version bump, storage-key change, Arianet table/backend/Web
    Push change, reminder change or runtime dependency was introduced.
-   Updated `LIFE_APP_VERSION` and service-worker `APP_VERSION` together
    to 1.14.0; the existing sound cache remains `sounds-v3` because no
    sound asset changed.
-   Testing: all eight inline JavaScript blocks passed Node syntax
    checks; service-worker syntax passed; CSS and manifest parsing
    passed; ZIP integrity passed. A synthetic headless Chromium
    interaction fixture (test-only `set_content` base-URL and
    localStorage shim; service worker not registered) verified
    existing-item view mode, title/content click-to-edit, explicit Edit
    from the record and hierarchy views, new-record edit mode, Save &
    close persistence, explicit close, full-screen toggle and Escape
    behavior, full-screen state preservation while entering edit mode,
    per-type icon shape/color persistence, checkbox hiding, alternate
    Complete/Reopen actions in rows and view mode, completion state
    changes, Model defaults for older schema-v1 backups, and no
    horizontal overflow at 390px including the mobile full-screen
    editor. No browser runtime errors were observed. Live Arianet
    synchronization, deployed service-worker behavior and physical
    PC/phone verification remain outstanding.

## v1.14.1 redesign --- Contextual per-record icon customization

-   Replaced the incorrect all-record-types Settings panel with
    system-wide defaults for exactly five requested entries: Task,
    Project, Goal, Reference and Item box (the Inbox item type). Legacy
    Responsibility, Commitment, Calendar event, Recurring activity,
    Interest / possibility and Milestone records remain supported in
    data and rendering but are no longer listed as appearance-setting
    categories.
-   Added an on-the-fly icon picker to the icon control beside each
    opened record's title, in both view and edit modes. The picker
    searches the complete 55-symbol SVG icon set bundled in
    `index.html`, offers preset color swatches, a native custom color
    input, Remove icon and Use type default.
-   Added optional record-level `iconAppearance` overrides (`icon`,
    `color`, `hidden`). Per-record settings take precedence over the
    type-level `settings.itemAppearance` defaults. Choosing Type default
    removes the record override; choosing Remove icon stores an explicit
    hidden override.
-   The shared `itemIcon(type, record)` renderer applies overrides to
    rows and editor identity. When a record icon is hidden, the row does
    not render an empty `.rowicon` element, so its title shifts
    naturally without a reserved icon gap. In the editor, the hidden
    icon control moves to a compact Add icon action in the context
    kicker, leaving the title aligned to the content edge.
-   Kept the type-level checkbox visibility setting for completable main
    types and preserved the separate Complete/Reopen action. Inbox/Item
    box does not receive a completion checkbox setting.
-   `Model.validate()` sanitizes per-record icon overrides against the
    bundled icon allowlist and six-digit hex colors. The optional record
    field is part of the existing canonical item object, JSON backup and
    normal Arianet record synchronization. Workspace schema remains
    version 1; old schema-v1 backups receive the five requested system
    defaults, and legacy records remain intact.
-   Updated `LIFE_APP_VERSION` and service-worker `APP_VERSION` together
    to 1.14.1. No sound asset/cache, reminder, Web Push, Arianet
    backend, local-storage key or runtime dependency changed.
-   Targeted checks: all eight inline JavaScript blocks passed Node
    syntax checks; service-worker syntax, CSS parsing, manifest
    validation and ZIP integrity passed. Browser tests cover picker
    open/close, search filtering, all icon choices,
    preset/custom/type-default color selection, remove/reset behavior,
    persistence/reopen, system default precedence, per-record override
    precedence, hidden-row gap removal, nested-subtask icon visibility,
    edit-mode Save & close, record timestamp updates for sync conflict
    ordering, full-screen Escape priority, and mobile layout. Live
    Arianet synchronization and physical-device verification remain
    outstanding.

## v1.15.0 --- Rich text editor foundations

Stage 1 of Batch 8 adds simple inline strikethrough, inline code, text
highlighting, hyperlink insertion/editing/removal, active toolbar
states, keyboard shortcuts, selection preservation, sanitized copy/paste
and paragraph-level RTL/LTR direction. It extends the existing
`RichDocument` structured JSON adapter and keeps the native
`contenteditable` editor; no third-party editor framework or runtime
dependency was added. Existing document schema version remains
compatible; new inline marks and paragraph direction are optional and
old documents normalize unchanged.

The toolbar now includes Bold, Italic, Underline, Strikethrough, Inline
code, Highlight, Link, Unlink, H1-H3, bullet/numbered lists, RTL/LTR and
Undo/Redo. Shortcuts include Ctrl/Cmd+B/I/U, Ctrl/Cmd+K and
Ctrl/Cmd+Shift+X. Paste and copy retain a small safe formatting
allowlist; unsupported pasted markup and unsafe URL schemes are removed.

Tests performed: all eight inline JavaScript blocks pass Node syntax
checks; service-worker syntax passes; source version and service-worker
version both report 1.15.0. Browser/device interaction, live Arianet
synchronization and PWA deployment verification remain outstanding.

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
devices and live Arianet remain unverified. Next planned work is Batch 8
Stage 3, pending approval.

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

Batch 10 --- Welcome experience --- was completed in v1.19.0 and refined
in v1.19.1. Batch 11 --- Visual and typography refinements --- was
delivered in v1.20.0 and refined through v1.20.4. Batch 12 shipped in v1.21.2. Batch 27
--- Embedded personal music player --- is low priority and optional.

## v1.20.3 --- Settings navigation hotfix

-   Fixed a failure-containment gap in Settings rendering: each major
    Settings section now renders independently. An exception in one
    section is logged and replaced with a visible fallback instead of
    aborting the entire Settings page. Appearance, item defaults,
    data/privacy, cloud synchronization, reminders, attention
    preferences, Dashboard and archived records are isolated.
-   Guarded post-render icon animation processing so a malformed or
    unsupported SVG animation cannot interrupt the navigation/render
    lifecycle. Icon animation remains presentation-only; navigation and
    settings content do not depend on it.
-   No workspace schema, local/cloud storage key, synchronization
    protocol, reminder behavior, icon definitions or preference values
    changed. Updated the app and service-worker version markers together
    to 1.20.3 so installed PWAs fetch the hotfix shell.
-   Validation: inline JavaScript and service-worker syntax,
    HTML/CSS/manifest parsing and ZIP integrity checked. Browser
    interaction testing could not be completed in this environment
    because Chromium navigation is blocked by the execution policy
    (`ERR_BLOCKED_BY_ADMINISTRATOR`). Live Arianet and physical-device
    verification remain outstanding.

## v1.20.2 --- Animated icon expression controls (Batch 11 refinement)

-   Added three device-local animated-icon expression levels under
    Settings & backup → Appearance → Animated icons: **Subtle** (the
    v1.20.1 baseline), **Normal** (about 30% stronger movement and 25%
    longer duration) and **Expressive** (about 50% stronger movement and
    50% longer duration). The setting is stored alongside the existing
    `life.animated-icons.v1@<base-path>` preference, preserving
    compatibility with older `{enabled: boolean}` values.
-   Added an in-settings SVG preview and Replay control. Changing the
    expression saves immediately and previews the selected level when
    animation is enabled.
-   Expression profiles are applied centrally by `LIFE_ICON_MOTION`;
    they adjust shared SVG motion amplitude, part sequencing and
    animation durations rather than duplicating icon assets or rewriting
    each icon. Existing general Interface animation speed remains
    respected.
-   The existing Animated icons toggle, `LIFE_MOTION` gate,
    operating-system reduced-motion override, all 65 icon identifiers,
    type defaults, per-record icon overrides, custom colors and
    hidden-icon behavior are unchanged. No workspace schema, export,
    Arianet payload, sound, font or asset changes. The deletion
    animation remains pinned to its existing behavior and is not scaled
    by expression profiles.
-   Validation: all eight inline JavaScript blocks and
    `service-worker.js` pass Node syntax checks; the manifest parses as
    JSON; embedded CSS and HTML parse successfully; all 65 icon
    identifiers remain present; the deletion keyframe is unchanged.
    Focused synthetic tests cover legacy preference fallback, the three
    profile timings/amplitudes, persistence, motion gating and deletion
    exclusion. Chromium was available but its headless launch hung in
    this environment, so interactive browser rendering, deployed PWA
    update behavior, live Arianet sync and physical-device rendering
    remain unverified.

## v1.20.1 --- Universal icon interaction animations (Batch 11 refinement)

-   Reworked icon interaction effects around a reusable SVG-part
    animation layer. The existing icon path data is split into separate
    SVG path elements at render time so individual parts can animate
    independently without changing the selected icon name or visual path
    geometry. The full 65-icon bundled set receives a restrained generic
    interaction cue; familiar shapes add focused details such as
    folder-tab/paper movement, a task check flicker, a goal-centre
    target hit, a small calendar-page motion, Dashboard tile feedback,
    Inbox-tray lift and a short Settings gear turn.
-   Sidebar navigation now animates the icon of the destination actually
    selected across Dashboard, Inbox, Calendar, Goals, Projects, Tasks,
    Info Vault and Settings. This replaces the previous Projects-only
    flip and the unrelated deadline cue used for Dashboard/Calendar.
-   Clicking a record row or opening its icon picker animates the
    currently resolved icon, including per-record custom icons. Choosing
    a new icon previews the newly selected icon with the same
    interaction effect. Type defaults, record overrides, custom colors,
    hidden state, Remove icon, Use type default and checkbox visibility
    remain owned by the existing resolver and data model.
-   Replaced the clunky completion bounce/draw with a shorter, smoother
    check-mark reveal. Reopen feedback is similarly restrained. The
    permanent-deletion animation and its timing are intentionally
    unchanged.
-   No workspace schema, `settings.itemAppearance` shape, record
    `iconAppearance` shape, local storage key, cloud payload, sound
    behavior, font assets or runtime dependency changed. General motion
    and OS reduced-motion remain authoritative; the independent Animated
    icons preference remains enabled by default.
-   Validation: all inline JavaScript blocks and service-worker syntax
    pass Node checks; manifest JSON, HTML structure, embedded CSS and
    ZIP integrity pass. Synthetic checks cover path segmentation and all
    icon identifiers, navigation selector coverage, reduced-motion
    gating, completion/deletion class preservation and unchanged Model
    icon data. Full browser rendering, deployed PWA update behavior,
    live Arianet sync and physical-device motion remain unverified.

## v1.20.0 --- Animated SVG icons and typography (Batch 11)

-   Expanded the bundled icon catalogue from 55 to 65 SVG shapes.
    Existing icon identifiers and path definitions remain available; the
    new names are additive.
-   Added `LIFE_ICON_MOTION` as a separate, device-local semantic
    animation controller. Deliberate one-shot effects cover
    completion/reopen, project opening/navigation, deadline attention
    and destructive confirmation/save feedback. Effects are triggered by
    explicit actions, not routine re-renders or a DOM observer.
-   Preserved the existing icon customization model without changing its
    data shape or precedence: `settings.itemAppearance` continues to
    store defaults for Task, Project, Goal, Reference and Inbox; each
    canonical record's optional `iconAppearance` override still wins.
    Selected shape, six-digit custom color, `hidden: true`, Remove icon,
    Use type default, and checkbox visibility remain owned by the
    existing resolver and picker. Animation is applied after
    `itemIcon()` resolves the presentation. Turning Animated icons off
    keeps the same chosen SVG static; hidden icons remain hidden.
-   Animated icons are enabled by default for new and existing
    installations. The separate `life.animated-icons.v1@<base-path>`
    preference is device-local and is not workspace data, exported or
    synchronized. It also respects `LIFE_MOTION` and
    `prefers-reduced-motion`; either general motion being disabled or OS
    reduced motion suppresses the SVG effects.
-   Added a device-local Interface font selector: System default, Inter
    and Life Sans. Inter and Life Sans are bundled as local WOFF2
    subsets, with their license texts in `fonts/`; no font CDN or
    runtime dependency is used. The default remains System default. The
    fonts are included in the service-worker app shell for offline use.
-   Updated `LIFE_APP_VERSION` and service-worker `APP_VERSION` together
    to 1.20.0. Workspace schema remains v1. The
    `settings.itemAppearance` and record `iconAppearance` shapes, JSON
    backup format, Arianet payload/merge behavior, reminder delivery,
    reminder alarm, interface-sound controller and sound cache namespace
    are unchanged.
-   Validation: all eight inline JavaScript blocks and the service
    worker pass `node --check`; the manifest parses; the HTML and
    embedded stylesheets parse; all 65 icon names have bundled SVG path
    data; all four WOFF2 fonts parse and are included in the
    service-worker app shell; and app/service-worker versions match.
    Synthetic tests against the actual model implementation confirm that
    type-level icon settings, record-level icon/color/hidden overrides,
    and checkbox visibility survive validation unchanged. Live browser
    interaction, deployed PWA updates, live Arianet sync and
    physical-device rendering were not exercised.

## v1.19.1 --- Welcome dashboard refinement (Batch 10 follow-up)

-   Replaced the Dashboard's date / "Your workspace" / slogan hero with
    the time-aware welcome message.
-   Added a "Welcome message" visibility toggle to Dashboard →
    Customize. It is enabled by default; hiding it removes the hero area
    while keeping Customize available. Existing dashboard panel order is
    preserved.
-   Removed the welcome card's Dismiss button and the duplicate
    visibility toggle from Settings → Appearance. Appearance retains
    reappearance interval, typing animation and jingle controls.
-   Welcome startup now respects the dashboard visibility setting before
    updating its display cadence or scheduling the opening jingle.
    Hiding the area cancels pending welcome audio; the jingle remains
    gesture-gated and uses `LIFE_SOUND`.
-   Workspace schema remains version 1; missing `settings.zones.welcome`
    values default to true. A legacy device-local disabled preference is
    migrated once to the new dashboard visibility setting. No reminder,
    Arianet, alarm or external dependency changes.
-   Updated application and service-worker versions to 1.19.1.

## v1.18.0 --- Toggle blocks, slash commands and find/replace

-   Added expandable/collapsible toggle blocks to the existing
    structured `RichDocument` tree. Toggle content can contain any
    supported block, including other toggles, with a bounded nesting
    depth and normalized title/open attributes. Toggle headings and
    nested content survive HTML/JSON conversion and existing record
    persistence.
-   Added a slash-command menu, opened by typing `/` on an empty
    paragraph or using the toolbar. Block choices are driven by a small
    registry; future block definitions can be registered with
    `registerDocumentBlock()` rather than adding another hard-coded menu
    branch. Existing toolbar insertion actions remain available.
-   Added Find and Replace in the document toolbar, including next-match
    navigation, optional case matching and replace-all across formatted
    text runs, toggle headings and code-block text. Replacement
    preserves each text run's existing marks. Matches spanning multiple
    differently formatted text runs are not treated as one continuous
    match.
-   Fixed RTL/LTR direction for bullet, numbered and checklist lists.
    Direction is stored on the list node and rendered with logical
    padding/alignment so markers move to the correct side.
-   Kept workspace schema version 1, the existing
    `document.schemaVersion: 1`, local-first save path, autosave guards,
    view-mode read-only behavior and cloud payload shape. New `toggle`
    document nodes are backward-compatible at the workspace level, but
    older app clients may discard unknown block nodes when they edit and
    save a document. Upgrade all devices/clients before editing
    documents that contain toggles and keep a backup.
-   No external editor framework, package, CDN, backend change or
    migration was introduced.
-   Static checks: all eight inline JavaScript blocks pass
    `node --check`; service-worker syntax passes; manifest JSON parses;
    ZIP integrity passes. The available headless Chromium executable did
    not complete a DOM test in this environment, so interactive editor
    behavior, clipboard, mobile layout, live Arianet sync, deployed PWA
    updates and physical-device behavior remain unverified.

**Next proposed priority:** Batch 13 — Inbox and capture workflow. Batch 27 --- Embedded personal music
player --- is low priority and optional. Whiteboard canvas, embedded
websites and multiple simultaneous document windows remain deferred.
