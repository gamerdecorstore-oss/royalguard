MY ROYAL GUARD — Complete App Specification Prompt
FONTS
Titles/logo: Sevillana (Google Fonts, weight 400)
All other text — labels, nav, buttons, body, timers: Oswald (Google Fonts, weights 300 400 500 600 700)
Load via @import in CSS. Replace ALL mentions of Cinzel Decorative with Sevillana, and ALL mentions of Cinzel + Cormorant Garamond with Oswald.
OVERVIEW
"My Royal Guard" is a personal task chrono-tracker app built for a single user who juggles multiple business channels (website, Etsy stores, social media, etc.). It tracks tasks with a built-in stopwatch, keeps records of best times, maintains streaks, nags the user when idle, auto-logs daily summaries at midnight, and exports data as JSON for future analysis. The entire app speaks in a royal persona — addressing the user as "my Lord" or "my Lady" depending on the chosen persona.
SETTINGS SYSTEM
Persona Toggle (2 modes)
The user can switch between two personas in settings. This changes ALL system messages, labels, and terminology throughout the app.
Royal Guard (masculine, commanding)
Title: "MY ROYAL GUARD"
Subtitle: "At your service, my Lord"
Address: "my Lord"
Tabs are called: Realms
Tasks are called: Quests
Dashboard is called: War Room
Timer start: "The clock begins, my Lord."
Timer stop: "Duly noted, my Lord."
New record: "A new record, my Lord! Most impressive."
Nag popup: "My Lord, you have tasks awaiting your attention!"
Nag dismiss button: "I shall attend to them!"
Add realm prompt: "A new realm, my Lord?"
Delete realm confirm: "Shall I dismiss this realm, my Lord?"
Add quest prompt: "A new quest, my Lord?"
Delete quest confirm: "Shall I strike this from the records, my Lord?"
Bell on: "I shall remind you every 5 minutes, my Lord."
Bell off: "I shall hold my tongue, my Lord."
Export: "Your royal records have been exported, my Lord."
Empty quests: "No quests yet, my Lord. Shall we begin?"
Empty dashboard: "No records yet, my Lord. Begin your conquests!"
No realms: "Create your first realm to begin, my Lord."
No archives: "No archives yet, my Lord. They will appear after midnight."
Submit button: "Decree"
Cancel button: "Dismiss"
Start button: "BEGIN"
Stop button: "HALT"
Nav labels: REALMS | WAR ROOM | ARCHIVES
Royal Maiden (feminine, graceful)
Title: "MY ROYAL MAIDEN"
Subtitle: "At your service, my Lady"
Address: "my Lady"
Tabs are called: Gardens
Tasks are called: Errands
Dashboard is called: Parlour
Timer start: "The hourglass turns, my Lady."
Timer stop: "Gracefully noted, my Lady."
New record: "A splendid new record, my Lady! Truly elegant."
Nag popup: "My Lady, your errands await your graceful touch!"
Nag dismiss button: "I shall tend to them!"
Add realm prompt: "A new garden, my Lady?"
Delete realm confirm: "Shall I retire this garden, my Lady?"
Add quest prompt: "A new errand, my Lady?"
Delete quest confirm: "Shall I remove this from the scrolls, my Lady?"
Bell on: "I shall gently remind you every 5 minutes, my Lady."
Bell off: "I shall keep quiet, my Lady."
Export: "Your royal scrolls have been exported, my Lady."
Empty quests: "No errands yet, my Lady. Shall we begin?"
Empty dashboard: "No records yet, my Lady. Begin your journey!"
No realms: "Create your first garden to begin, my Lady."
No archives: "No archives yet, my Lady. They will bloom after midnight."
Submit button: "Inscribe"
Cancel button: "Withdraw"
Start button: "BEGIN"
Stop button: "PAUSE"
Nav labels: GARDENS | PARLOUR | ARCHIVES
Color Themes (7 options)
Obsidian & Gold (default)
bg: #08080a, bg2: #0c0c10, bg3: #111116
gold: #c9a84c, goldLight: #e8d48b, goldDim: #8a7535
text: #bbb, dim: #555, border: #18181f
red: #7a2828, green: #2a5a2a
Rose Dynasty
bg: #2B0A1A, bg2: #33101f, bg3: #3d1428
gold: #D4AF37, goldLight: #e8d48b, goldDim: #a08428
text: #e8c8d4, dim: #8a5a6a, border: #4a1a2e
red: #8b2040, green: #2a5a3a, accent: #C45B7C
Crimson Throne
bg: #1C0A0A, bg2: #221010, bg3: #2a1414
gold: #C9A84C, goldLight: #e8d48b, goldDim: #8a7535
text: #d4bfbf, dim: #6a4a4a, border: #3a1818
red: #8B1A1A, green: #2a5a2a, accent: #8B1A1A
Modern Crown
bg: #2D1B4E, bg2: #33205a, bg3: #3a2568
gold: #E8C872, goldLight: #f0da9a, goldDim: #a08840
text: #d4c8e8, dim: #7a6a8a, border: #3d2870
red: #8a2848, green: #2a6a4a, accent: #8B5CF6
Royal Navy
bg: #14213D, bg2: #1a2848, bg3: #203052
gold: #C8A951, goldLight: #dcc47a, goldDim: #8a7535
text: #c8cad4, dim: #5a6878, border: #253558
red: #7a2828, green: #2a5a3a, accent: #3D5A80
Midnight Monarch
bg: #1A1A2E, bg2: #202038, bg3: #262644
gold: #C5A55A, goldLight: #d8c07a, goldDim: #8a7535
text: #c8c8d8, dim: #6a6a8a, border: #2a2a48
red: #7a2848, green: #2a5a4a, accent: #533483
Emerald Reign
bg: #1E3A3A, bg2: #224040, bg3: #284848
gold: #C8A84C, goldLight: #e0c87a, goldDim: #8a7535
text: #c8d4d0, dim: #5a7a72, border: #2a4a48
red: #7a3828, green: #2D6A5A, accent: #2D6A5A
Settings UI
Accessed via a gear icon (⚙) pill button in the header
Opens as a centered modal overlay with backdrop blur
Title: "SETTINGS" in Sevillana, gold, centered
Two sections:
PERSONA: two side-by-side cards. Each shows an icon (♛ for Guard, ♚ for Maiden), label, and short description. Active one has gold border and subtle gold bg tint.
THEME: 2-column grid of theme cards. Each shows 4 color swatches (bg, gold, accent, text) and theme name below. Active one has gold border.
"Close" gold button at bottom
Persona and theme choices save to persistent storage immediately
DESIGN & AESTHETICS
Overall Vibe
Dark royal luxury — NOT generic dark mode
Refined, intentional, with depth and texture
Should feel like a tool a medieval lord/lady's personal assistant would use if they had a computer
Typography
Title/logo: Sevillana (400 weight, letter-spacing 3-4px)
Labels/nav/buttons/body/timers: Oswald (700 weight for labels, 400-500 for body, letter-spacing 2-3px, uppercase where specified)
All nav and label text is UPPERCASE
Royal italic style for system messages and toast notifications
Visual Details
Subtle SVG noise texture on app background for depth (not flat color)
Ornamental divider under header: two gradient lines with a gold diamond (♦) in center
Cards have a 2px left-border accent that appears gold on hover and when active
Gold gradient top-line on War Room/Parlour hero stat card
Borders use 2px border-radius (sharp, structured, regal — not rounded)
Gradient gold buttons (not flat) with hover lift effect (translateY -1px)
Active timer bar has a breathing glow animation (box-shadow pulses)
Cards fade-up with staggered animation on load (animationDelay per card index, 60ms gap)
App fades in on mount (opacity 0 to 1 transition, 0.6s)
Custom scrollbar: thin (5px), dark track, subtle thumb
NO emojis anywhere in the UI — text and unicode symbols only
LAYOUT STRUCTURE
Header
Left: Crown symbol (♕ unicode) + app title (changes with persona) + subtitle
Right: Three pill buttons — "BELL ON/OFF" toggle + "EXPORT" + gear icon for settings
Below header: ornamental gold divider line with diamond center
Active Timer Bar (conditional — only shows when a task timer is running)
Shows below header/ornament
Displays: task name + realm/garden name + live timer counting up + HALT/PAUSE button
Has breathing gold glow animation
Timer uses tabular-nums font-variant for stable character width
Main Navigation (3 tabs)
Fixed horizontal nav bar with 3 equal buttons
Guard mode: REALMS | WAR ROOM | ARCHIVES
Maiden mode: GARDENS | PARLOUR | ARCHIVES
Active tab has gold text + gold bottom border (2px)
Inactive tabs are dim colored
Oswald font, 10px, letter-spacing 3px, uppercase
Sub-Navigation (Realm/Garden Tabs)
Appears directly below main nav as a second row
Shows all created realms/gardens as equal-width tabs
If only 1 realm exists: it spans the full width
If multiple realms: they split equally across the row
Active tab has gold-light text + gold bottom border + subtle gold background tint
A "+" button on the far right to add new realms (separated by left border)
Each tab has a small "x" to delete it (with royal confirmation dialog)
VIEWS

Realms/Gardens View (default)
Realm Header
Realm name in large Sevillana font (22px, gold-light, letter-spacing 2px)
"+ QUEST" or "+ ERRAND" dashed button on the right

Quest/Errand Cards
Each task is a card with:
Top row: Task name (Oswald, 17px, gold-light) + "x" delete button (very dim, appears on hover)
Stats row: TOTAL — SESSIONS — RECORD — STREAK (each with tiny Oswald uppercase label above value)
Action row:
If not running: BEGIN button (dark green gradient background, green text)
If running: live timer (28px, gold-light, tabular-nums) + HALT/PAUSE button (dark red gradient)
Session History (collapsible):
Summary label: "SESSION HISTORY" — starts collapsed
Shows last 5 sessions in reverse chronological order
Each row: date/time — duration
If that session is the record, shows "RECORD" label in gold next to it
Active card styling: gold left-border accent, subtle gold background tint, gold-tinted border
Cards fade-up on load with staggered delay (60ms per card index)
Hover: border brightens, gold left-border accent appears

War Room / Parlour View
Hero Stat Card
Label: "TOTAL TIME SERVED" (Oswald, 10px, letter-spacing 4px)
Large time display (34px, gold-light, Oswald)
Subtitle: "X quests across Y realms" or "X errands across Y gardens" (dim italic)
Gold gradient line across top edge of card

Realm/Garden Grid (2 columns)
One mini card per realm with time > 0
Each shows: realm name (Oswald, gold, 11px) + total time (22px) + quest count
Fade-up animation with staggered delay (80ms)
Hover: gold border accent
Records Section
"RECORDS" section title (Oswald, 10px, letter-spacing 4px, gold, bottom border)
Top 5 tasks sorted by most sessions, showing task name + best time
Streaks Section
"STREAKS" section title (same styling)
Top 5 tasks sorted by longest streak, showing task name + streak days

Archives View
Log List
Each day shows as a clickable card: date (Sevillana, gold) + total time + "X realms/gardens active"
Fade-up animation with staggered delay
Click to drill into that day's detail

Log Detail
"Back" ghost button at top
Hero card with date + total time
One card per active realm that day with realm name + total time + task list
CORE FUNCTIONALITY
Realm/Garden Management
User can create unlimited realms
User can delete realms (with persona-appropriate royal confirmation dialog)
Realms appear as sub-tabs under the first nav item
Creating a new realm auto-selects it
Deleting the selected realm auto-selects the first remaining realm
If a deleted realm contains the currently running task, that task is stopped
Quest/Errand Management
Tasks live inside realms
User can create unlimited tasks per realm
User can delete tasks (with persona-appropriate royal confirmation)
Each task tracks: name, sessions array, bestTime, totalTime, streak, lastDate, startedAt
Chrono/Timer System
Only ONE task can be running at a time across ALL realms
Starting a new task automatically stops the current running task first (session is saved)
Timer counts UP from 0 (not a countdown)
Timer displays in two places: inside the quest card AND in the global active timer bar at top
Timer updates every 1 second via setInterval tick
When stopped, a session object is recorded: { start: timestamp, end: timestamp, duration: milliseconds }
Record Tracking
Record = the shortest/fastest time for completing a task
When a task is stopped and its duration is LESS than the current bestTime, it's a new record
Toast notification fires with persona-appropriate record message
First ever session sets the initial bestTime (no notification for first)
Streak Tracking
A streak counts consecutive DAYS a task was worked on
If last session date was yesterday: streak increments by 1
If last session date was today: streak stays the same
If last session date was anything else or null: streak resets to 1
Nag/Reminder System
Toggle button in header: "BELL ON" / "BELL OFF"
When ON and NO task is currently running: a popup appears every 5 minutes
Popup is a centered modal overlay with backdrop blur:
Crown symbol (♕) with pulse animation
Persona-appropriate nag message
Dismiss button with persona-appropriate text
Clicking outside the popup or the button dismisses it
When a task IS running, nag interval is cleared
Nag state persists in storage
Midnight Auto-Save (Daily Log)
At 00:00 midnight local time, the app automatically seals the current day's data into a daily log
Uses setTimeout calculated from msToMidnight(), then reschedules for next midnight
Daily log captures for that specific date only:
date (YYYY-MM-DD string)
totalTime (sum of all session durations for that date)
tabs array: each realm that had activity with realm name, total time, and list of tasks
Export System
"EXPORT" button in header
Downloads a JSON file named "royal-guard-YYYY-MM-DD.json"
JSON contains: exportedAt, app title, dailyLogs, and all tabs with full task data including sessions
DATA PERSISTENCE
All data stored using window.storage persistent API (survives sessions, works offline)
Storage key: "royal-guard"
Data structure:
{
"tabs": [
{
"id": "unique-id",
"name": "Realm Name",
"tasks": [
{
"id": "unique-id",
"name": "Task Name",
"sessions": [
{ "start": 1713500000000, "end": 1713501800000, "duration": 1800000 }
],
"bestTime": 1800000,
"totalTime": 5400000,
"streak": 3,
"lastDate": 1713501800000,
"startedAt": null
}
]
}
],
"activeTaskId": null,
"selectedRealmId": null,
"nagEnabled": true,
"theme": "obsidian",
"persona": "guard",
"dailyLogs": {}
}
TECHNICAL SPECS
Single React JSX file with default export
React hooks: useState, useEffect, useCallback, useRef
Google Fonts: Sevillana (400) and Oswald (300 400 500 600 700) loaded via @import in CSS
All styles in a dynamically generated CSS string based on active theme (CSS variables)
CSS class-based styling (not inline styles)
CSS animations: slideDown (toast), pulse (loading/nag crown), glow (active bar), fadeUp (cards)
Responsive: max-width 640px, centered, works on mobile and desktop
Uses window.storage API for persistence (NOT localStorage/sessionStorage)
IDs generated via Date.now().toString(36) + random suffix
No external dependencies beyond React
FORM INTERACTIONS
Add realm/garden form: appears below sub-nav when "+" is clicked
Add quest/errand form: appears below realm header when "+ QUEST/ERRAND" is clicked
Both forms have: italic royal prompt label + text input + gold submit button + ghost cancel button
Enter key submits the form
Input auto-focuses when form opens
Forms close and reset after submission or dismissal
TOAST NOTIFICATIONS
Fixed positioned at top center of viewport
Gold border, dark gold-tinted gradient background
Crown symbol (♕) prefix
Italic Oswald font
Slides down with cubic-bezier animation
Auto-dismisses after 3.5 seconds
Only one toast at a time (new replaces old)
IMPORTANT RULES
No emojis anywhere in the UI — only text and unicode symbols
All label text UPPERCASE with letter-spacing
Royal/medieval language throughout, adapting to chosen persona
No generic AI aesthetics — refined luxury dark theme with intentional design
Sharp borders (2px radius max), not rounded
Gold is the dominant accent — used sparingly and intentionally for hierarchy
Colors dynamically change based on selected theme via CSS variables
All persona language changes dynamically — no hardcoded text anywhere
always choose good background color where text will be shown