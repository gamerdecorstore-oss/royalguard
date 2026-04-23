'use client'

import { useState, useEffect, useCallback, useRef } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

interface Session {
  start: number
  end: number
  duration: number
}

interface Task {
  id: string
  name: string
  sessions: Session[]
  bestTime: number | null
  totalTime: number
  streak: number
  lastDate: number | null
  startedAt: number | null
  createdAt: number | null
  priority: number
}

interface Realm {
  id: string
  name: string
  tasks: Task[]
}

interface DailyLogTask {
  id: string
  name: string
  totalTime: number
  sessions: number
}

interface DailyLogRealm {
  id: string
  name: string
  totalTime: number
  tasks: DailyLogTask[]
}

interface DailyLog {
  date: string
  totalTime: number
  tabs: DailyLogRealm[]
}

interface AppData {
  tabs: Realm[]
  activeTaskId: string | null
  selectedRealmId: string | null
  nagEnabled: boolean
  theme: string
  persona: string
  dailyLogs: Record<string, DailyLog>
}

// ─── Personas ─────────────────────────────────────────────────────────────────

const PERSONAS = {
  guard: {
    title: 'MY ROYAL GUARD',
    subtitle: 'At your service, my Lord',
    address: 'my Lord',
    tabsWord: 'Missions',
    tasksWord: 'Quests',
    taskSingular: 'QUEST',
    dashboardWord: 'War Room',
    timerStart: 'The clock begins, my Lord.',
    timerStop: 'Duly noted, my Lord.',
    newRecord: 'A new record, my Lord! Most impressive.',
    nagPopup: 'My Lord, you have tasks awaiting your attention!',
    nagDismiss: 'I shall attend to them!',
    addRealmPrompt: 'A new mission, my Lord?',
    deleteRealmConfirm: 'Shall I dismiss this mission, my Lord?',
    addQuestPrompt: 'A new quest, my Lord?',
    deleteQuestConfirm: 'Shall I strike this from the records, my Lord?',
    bellOn: 'I shall remind you every 5 minutes, my Lord.',
    bellOff: 'I shall hold my tongue, my Lord.',
    exportMsg: 'Your royal records have been exported, my Lord.',
    emptyQuests: 'No quests yet, my Lord. Shall we begin?',
    emptyDashboard: 'No records yet, my Lord. Begin your conquests!',
    noRealms: 'Create your first mission to begin, my Lord.',
    noArchives: 'No archives yet, my Lord. They will appear after midnight.',
    submit: 'Decree',
    cancel: 'Dismiss',
    start: 'BEGIN',
    stop: 'HALT',
    nav: ['MISSIONS', 'WAR ROOM', 'ARCHIVES'],
    icon: '♛',
    description: 'Commanding and precise',
  },
  maiden: {
    title: 'MY ROYAL MAIDEN',
    subtitle: 'At your service, my Lady',
    address: 'my Lady',
    tabsWord: 'Gardens',
    tasksWord: 'Errands',
    taskSingular: 'ERRAND',
    dashboardWord: 'Parlour',
    timerStart: 'The hourglass turns, my Lady.',
    timerStop: 'Gracefully noted, my Lady.',
    newRecord: 'A splendid new record, my Lady! Truly elegant.',
    nagPopup: 'My Lady, your errands await your graceful touch!',
    nagDismiss: 'I shall tend to them!',
    addRealmPrompt: 'A new garden, my Lady?',
    deleteRealmConfirm: 'Shall I retire this garden, my Lady?',
    addQuestPrompt: 'A new errand, my Lady?',
    deleteQuestConfirm: 'Shall I remove this from the scrolls, my Lady?',
    bellOn: 'I shall gently remind you every 5 minutes, my Lady.',
    bellOff: 'I shall keep quiet, my Lady.',
    exportMsg: 'Your royal scrolls have been exported, my Lady.',
    emptyQuests: 'No errands yet, my Lady. Shall we begin?',
    emptyDashboard: 'No records yet, my Lady. Begin your journey!',
    noRealms: 'Create your first garden to begin, my Lady.',
    noArchives: 'No archives yet, my Lady. They will bloom after midnight.',
    submit: 'Inscribe',
    cancel: 'Withdraw',
    start: 'BEGIN',
    stop: 'PAUSE',
    nav: ['GARDENS', 'PARLOUR', 'ARCHIVES'],
    icon: '♚',
    description: 'Graceful and elegant',
  },
}

// ─── Themes ───────────────────────────────────────────────────────────────────
// Each theme has:
//   dark: boolean  — light theme needs different button/text colors
//   interactive    — color for active/selected states (nav tab, card border, etc.)
//   hover          — color for hover-only effects

const THEMES = {
  // 1. LIGHT — warm ivory, monochromatic cream palette
  ivory: {
    label: 'Ivory Throne',
    dark: false,
    bg: '#faf8f2', bg2: '#f2ede2', bg3: '#e8e2d4',
    gold: '#5c4510', goldLight: '#2a1e08', goldDim: '#8a6828',
    text: '#1e1a10', dim: '#8a8070', border: '#d4cab0',
    red: '#8b1c1c', green: '#1e5c1e', accent: '#7a5818',
    interactive: '#7a5818',
    hover: '#b87c14',
  },
  // 2. DARK — near-black obsidian, classic gold, high contrast
  obsidian: {
    label: 'Obsidian & Gold',
    dark: true,
    bg: '#080808', bg2: '#111111', bg3: '#1c1c1c',
    gold: '#c9a84c', goldLight: '#e8d48b', goldDim: '#7a6530',
    text: '#ccc8bc', dim: '#4a4840', border: '#242420',
    red: '#7a2828', green: '#2a5a28', accent: '#c9a84c',
    interactive: '#c9a84c',
    hover: '#e8d48b',
  },
  // 3. PINK — dark rose, analogous rose-magenta palette
  rose: {
    label: 'Rose Court',
    dark: true,
    bg: '#160810', bg2: '#200d18', bg3: '#2c1220',
    gold: '#e87898', goldLight: '#f8b8c8', goldDim: '#984860',
    text: '#f0d0d8', dim: '#a87888', border: '#381826',
    red: '#9b2048', green: '#2a6a4a', accent: '#c44870',
    interactive: '#c44870',
    hover: '#f0a0bc',
  },
  // 4. BLUE + AMBER — complementary color pair (opposite on the wheel)
  sapphire: {
    label: 'Sapphire & Amber',
    dark: true,
    bg: '#08101a', bg2: '#0d1824', bg3: '#12202e',
    gold: '#5a90d4', goldLight: '#90bef0', goldDim: '#3a6090',
    text: '#c0cce0', dim: '#607090', border: '#182030',
    red: '#6a2848', green: '#2a706a', accent: '#d48c20',
    interactive: '#d48c20',
    hover: '#f0b040',
  },
  // 5. PURPLE — triadic scheme (purple + amber + teal as accents)
  amethyst: {
    label: 'Amethyst Vault',
    dark: true,
    bg: '#0e0a1a', bg2: '#150f26', bg3: '#1c1432',
    gold: '#9870e0', goldLight: '#c8a8f8', goldDim: '#6040a0',
    text: '#d4c8f0', dim: '#7860a8', border: '#261840',
    red: '#8a3068', green: '#3a9868', accent: '#e09030',
    interactive: '#e09030',
    hover: '#c8a8f8',
  },
  // 6. GREEN — deep forest, split-complementary (green + amber + red-orange)
  emerald: {
    label: 'Emerald Palace',
    dark: true,
    bg: '#081208', bg2: '#0e1a0e', bg3: '#142014',
    gold: '#60b040', goldLight: '#98d870', goldDim: '#387828',
    text: '#c0d8a8', dim: '#587848', border: '#182818',
    red: '#8a3820', green: '#50a830', accent: '#c8900a',
    interactive: '#c8900a',
    hover: '#90d850',
  },
  // 7. RED — dark crimson with classic gold, warm analogous palette
  crimson: {
    label: 'Crimson Seal',
    dark: true,
    bg: '#100808', bg2: '#180c0c', bg3: '#201010',
    gold: '#c9a84c', goldLight: '#e8d48b', goldDim: '#8a7040',
    text: '#e8d0c0', dim: '#6a5040', border: '#2c1212',
    red: '#c82828', green: '#5a8020', accent: '#c82828',
    interactive: '#c82828',
    hover: '#e86060',
  },
  // 8. COPPER/ORANGE — warm copper-bronze, analogous warm palette
  copper: {
    label: 'Copper Dusk',
    dark: true,
    bg: '#120e08', bg2: '#1a1408', bg3: '#221a0e',
    gold: '#c87038', goldLight: '#e8a870', goldDim: '#805028',
    text: '#e8d0a8', dim: '#6a5030', border: '#2a2010',
    red: '#8b2818', green: '#6a8020', accent: '#c87038',
    interactive: '#c87038',
    hover: '#e8a860',
  },
}

const PRIORITY_COLORS: Record<number, string> = {
  1: '#6a6a6a',
  2: '#93dc5c',
  3: '#d4b840',
  4: '#e07830',
  5: '#d43030',
}

type ThemeKey = keyof typeof THEMES
type PersonaKey = keyof typeof PERSONAS
type Theme = typeof THEMES[ThemeKey]

// ─── Helpers ──────────────────────────────────────────────────────────────────

function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

function fmt(ms: number) {
  const totalSec = Math.floor(Math.abs(ms) / 1000)
  const h = Math.floor(totalSec / 3600)
  const m = Math.floor((totalSec % 3600) / 60)
  const s = totalSec % 60
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  return `${m}:${String(s).padStart(2, '0')}`
}

function fmtAge(ms: number): string {
  const totalMin = Math.floor(ms / 60000)
  if (totalMin < 1) return '< 1m'
  const h = Math.floor(ms / 3600000)
  const d = Math.floor(ms / 86400000)
  if (h < 1) return `${totalMin}m`
  if (h < 24) { const m = totalMin - h * 60; return m > 0 ? `${h}h ${m}m` : `${h}h` }
  const remH = h - d * 24
  return remH > 0 ? `${d}d ${remH}h` : `${d}d`
}

function fmtDateTime(ts: number) {
  return new Date(ts).toLocaleString('en-US', {
    month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
  })
}

function todayStr() {
  return new Date().toISOString().slice(0, 10)
}

function yesterdayStr() {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return d.toISOString().slice(0, 10)
}

function msToMidnight() {
  const now = new Date()
  const midnight = new Date(now)
  midnight.setHours(24, 0, 0, 0)
  return midnight.getTime() - now.getTime()
}

const DEFAULT_DATA: AppData = {
  tabs: [],
  activeTaskId: null,
  selectedRealmId: null,
  nagEnabled: true,
  theme: 'ivory',
  persona: 'guard',
  dailyLogs: {},
}

function loadData(): AppData {
  if (typeof window === 'undefined') return DEFAULT_DATA
  try {
    const raw = localStorage.getItem('royal-guard')
    if (raw) return { ...DEFAULT_DATA, ...JSON.parse(raw) }
  } catch {}
  return DEFAULT_DATA
}

function saveData(data: AppData) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem('royal-guard', JSON.stringify(data))
  } catch {}
}

// ─── CSS builder ──────────────────────────────────────────────────────────────

function buildCSS(t: Theme) {
  // Button text colors adapt to light vs dark theme
  const stopTxt  = t.dark ? '#e09090' : t.red
  const stopHov  = t.dark ? '#ffaaaa' : '#5a0808'
  const beginTxt = t.dark ? '#7abf7a' : t.green
  const beginHov = t.dark ? '#a0e0a0' : '#0a4a0a'

  return `
@import url('https://fonts.googleapis.com/css2?family=MedievalSharp&family=Oswald:wght@300;400;500;600;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg: ${t.bg};
  --bg2: ${t.bg2};
  --bg3: ${t.bg3};
  --gold: ${t.gold};
  --gl: ${t.goldLight};
  --gd: ${t.goldDim};
  --tx: ${t.text};
  --dim: ${t.dim};
  --border: ${t.border};
  --red: ${t.red};
  --green: ${t.green};
  --ia: ${t.interactive};
  --ih: ${t.hover};
}

html, body { height: 100%; background: var(--bg); }

body {
  color: var(--tx);
  font-family: 'Oswald', sans-serif;
  font-weight: 400;
  min-height: 100vh;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
}

::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: var(--bg2); }
::-webkit-scrollbar-thumb { background: var(--gd); border-radius: 2px; }

@keyframes fadeIn    { from { opacity: 0; }                             to { opacity: 1; } }
@keyframes fadeUp    { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
@keyframes slideDown { from { opacity: 0; transform: translateX(-50%) translateY(-20px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }
@keyframes pulse     { 0%,100% { opacity: 1; } 50% { opacity: 0.35; } }
@keyframes glow      { 0%,100% { box-shadow: 0 0 6px ${t.interactive}55, 0 0 18px ${t.interactive}22; } 50% { box-shadow: 0 0 14px ${t.interactive}99, 0 0 36px ${t.interactive}44; } }

.app {
  max-width: 640px;
  margin: 0 auto;
  min-height: 100vh;
  animation: fadeIn 0.6s ease;
  padding-bottom: 48px;
}

/* ── Header ── */
.hdr {
  background: var(--bg2);
  border-bottom: 1px solid var(--border);
  padding: 14px 18px;
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
}
.hdr-l { display: flex; align-items: center; gap: 10px; min-width: 0; }
.hdr-crown { font-size: 26px; color: var(--gold); line-height: 1; flex-shrink: 0; }
.app-title {
  font-family: 'MedievalSharp', cursive;
  font-size: 20px; color: var(--gl); letter-spacing: 3px; line-height: 1.1; white-space: nowrap;
}
.app-sub { font-size: 10px; color: var(--dim); letter-spacing: 2px; font-style: italic; }
.hdr-r { display: flex; align-items: center; gap: 7px; flex-shrink: 0; }

.pill {
  font-family: 'Oswald', sans-serif;
  font-size: 9px; font-weight: 700; letter-spacing: 2px;
  padding: 5px 11px;
  border: 1px solid var(--border); border-radius: 2px;
  background: var(--bg3); color: var(--dim);
  cursor: pointer; transition: all 0.2s; text-transform: uppercase; white-space: nowrap;
}
.pill:hover { border-color: var(--ih); color: var(--ih); transform: translateY(-1px); }
.pill.on  { border-color: var(--ia); color: var(--ia); }
.pill.gear { font-size: 15px; padding: 4px 10px; }

/* ── Ornament ── */
.orn {
  display: flex; align-items: center;
  background: var(--bg2); padding: 0 18px; height: 18px;
  border-bottom: 1px solid var(--border);
}
.orn-line { flex: 1; height: 1px; background: linear-gradient(to right, transparent, var(--gd)); }
.orn-line.r { background: linear-gradient(to left, transparent, var(--gd)); }
.orn-dia { color: var(--gold); font-size: 10px; padding: 0 8px; }

/* ── Active bar ── */
.abar {
  background: linear-gradient(to right, var(--bg3), var(--bg2), var(--bg3));
  border-bottom: 1px solid var(--ia);
  padding: 9px 18px;
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  animation: glow 2.2s infinite ease-in-out;
}
.abar-info { display: flex; align-items: center; gap: 14px; flex: 1; min-width: 0; }
.abar-names { display: flex; flex-direction: column; min-width: 0; }
.abar-task {
  font-size: 12px; font-weight: 600; color: var(--gl);
  letter-spacing: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.abar-realm { font-size: 10px; color: var(--dim); letter-spacing: 1px; }
.abar-timer { font-size: 20px; font-weight: 600; color: var(--gl); font-variant-numeric: tabular-nums; white-space: nowrap; }

/* ── Buttons ── */
.btn-stop {
  font-family: 'Oswald', sans-serif;
  font-size: 10px; font-weight: 700; letter-spacing: 2px;
  padding: 5px 13px;
  border: 1px solid ${t.red}99; border-radius: 2px;
  background: linear-gradient(135deg, ${t.red}3a, ${t.red}22);
  color: ${stopTxt};
  cursor: pointer; transition: all 0.2s; flex-shrink: 0;
}
.btn-stop:hover { background: linear-gradient(135deg, ${t.red}66, ${t.red}44); color: ${stopHov}; transform: translateY(-1px); }

.btn-begin {
  font-family: 'Oswald', sans-serif;
  font-size: 11px; font-weight: 700; letter-spacing: 2px;
  padding: 7px 18px;
  border: 1px solid ${t.green}77; border-radius: 2px;
  background: linear-gradient(135deg, ${t.green}44, ${t.green}22);
  color: ${beginTxt};
  cursor: pointer; transition: all 0.2s; text-transform: uppercase;
}
.btn-begin:hover { background: linear-gradient(135deg, ${t.green}66, ${t.green}44); color: ${beginHov}; transform: translateY(-1px); }

.btn-gold {
  font-family: 'Oswald', sans-serif;
  font-size: 11px; font-weight: 700; letter-spacing: 2px;
  padding: 8px 16px;
  border: 1px solid var(--ia); border-radius: 2px;
  background: linear-gradient(135deg, ${t.interactive}33, ${t.interactive}1a);
  color: var(--ia);
  cursor: pointer; transition: all 0.2s; white-space: nowrap;
}
.btn-gold:hover { background: linear-gradient(135deg, ${t.interactive}55, ${t.interactive}33); color: var(--ih); transform: translateY(-1px); }

.btn-ghost {
  font-family: 'Oswald', sans-serif;
  font-size: 11px; font-weight: 600; letter-spacing: 2px;
  padding: 8px 14px;
  border: 1px solid var(--border); border-radius: 2px;
  background: transparent; color: var(--dim);
  cursor: pointer; transition: all 0.2s; white-space: nowrap;
}
.btn-ghost:hover { border-color: var(--dim); color: var(--tx); }

/* ── Nav ── */
.nav {
  display: flex; background: var(--bg2); border-bottom: 1px solid var(--border);
}
.nav-btn {
  flex: 1;
  font-family: 'Oswald', sans-serif;
  font-size: 10px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase;
  padding: 12px 4px; border: none; background: transparent;
  color: var(--dim); cursor: pointer;
  border-bottom: 2px solid transparent; transition: all 0.2s;
}
.nav-btn.on { color: var(--ia); border-bottom-color: var(--ia); }
.nav-btn:hover:not(.on) { color: var(--ih); }

/* ── Sub-nav ── */
.subnav {
  display: flex; background: var(--bg3); border-bottom: 1px solid var(--border); overflow-x: auto;
}
.subnav::-webkit-scrollbar { display: none; }

.rtab {
  flex: 1; min-width: 60px;
  font-family: 'Oswald', sans-serif;
  font-size: 10px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase;
  padding: 9px 6px; border: none; background: transparent;
  color: var(--dim); cursor: pointer;
  border-bottom: 2px solid transparent; transition: all 0.2s;
  display: flex; align-items: center; justify-content: center; gap: 5px;
}
.rtab.on { color: var(--ia); border-bottom-color: var(--ia); background: ${t.interactive}18; }
.rtab:hover:not(.on) { color: var(--ih); }
.rtab-x {
  font-size: 11px; color: transparent; cursor: pointer;
  transition: all 0.2s; padding: 0 2px; flex-shrink: 0;
  background: none; border: none; line-height: 1;
}
.rtab:hover .rtab-x { color: var(--dim); }
.rtab-x:hover { color: #ff7777 !important; }
.rtab-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.btn-add-realm {
  flex-shrink: 0; padding: 9px 14px;
  border: none; border-left: 1px solid var(--border);
  background: transparent; color: var(--dim);
  cursor: pointer; font-size: 17px; transition: all 0.2s;
}
.btn-add-realm:hover { color: var(--ih); background: ${t.hover}22; }

/* ── Forms ── */
.form-wrap {
  background: var(--bg3); border-bottom: 1px solid var(--border);
  padding: 11px 18px; display: flex; flex-direction: column; gap: 9px;
}
.form-wrap.inline {
  border: 1px solid var(--border); border-radius: 2px; margin-bottom: 14px;
}
.form-label { font-size: 11px; font-style: italic; color: var(--gd); letter-spacing: 1px; }
.form-row { display: flex; gap: 8px; }
.form-input {
  flex: 1; background: var(--bg2); border: 1px solid var(--border); border-radius: 2px;
  padding: 8px 12px; font-family: 'Oswald', sans-serif; font-size: 13px; color: var(--tx);
  outline: none; transition: border-color 0.2s;
}
.form-input:focus { border-color: var(--ia); }

/* ── Content ── */
.content { padding: 18px; }

.realm-hdr {
  display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;
}
.realm-title {
  font-family: 'MedievalSharp', cursive;
  font-size: 22px; color: var(--gl); letter-spacing: 2px;
}
.btn-add-quest {
  font-family: 'Oswald', sans-serif;
  font-size: 10px; font-weight: 700; letter-spacing: 2px;
  padding: 7px 13px; border: 1px dashed var(--gd); border-radius: 2px;
  background: transparent; color: var(--gd);
  cursor: pointer; transition: all 0.2s; text-transform: uppercase;
}
.btn-add-quest:hover { border-color: var(--ih); color: var(--ih); background: ${t.hover}22; }

/* ── Quest card ── */
.qcard {
  background: var(--bg2); border: 1px solid var(--border);
  border-left: 2px solid transparent; border-radius: 2px;
  margin-bottom: 10px; padding: 13px;
  transition: all 0.2s; animation: fadeUp 0.4s ease both;
}
.qcard:hover { border-color: var(--ih); border-left-color: var(--ih); }
.qcard.active { border-color: ${t.interactive}55; border-left-color: var(--ia); background: ${t.interactive}14; }

.qtop { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
.qname { font-size: 17px; font-weight: 600; color: var(--gl); letter-spacing: 1px; }
.qdel {
  font-size: 13px; color: transparent; cursor: pointer;
  transition: all 0.2s; background: none; border: none; padding: 0 4px; line-height: 1;
}
.qcard:hover .qdel { color: var(--dim); }
.qdel:hover { color: #ff7777 !important; }

.stats { display: flex; gap: 16px; margin-bottom: 12px; flex-wrap: wrap; }
.stat { display: flex; flex-direction: column; gap: 2px; }
.slbl { font-size: 9px; font-weight: 700; letter-spacing: 2px; color: var(--dim); text-transform: uppercase; }
.sval { font-size: 13px; font-weight: 500; color: var(--tx); font-variant-numeric: tabular-nums; }
.sval.open-val { color: var(--gd); font-style: italic; }

.action { display: flex; align-items: center; gap: 12px; }
.live-timer {
  font-size: 28px; font-weight: 600; color: var(--gl);
  font-variant-numeric: tabular-nums; letter-spacing: 2px;
}

.sess-toggle {
  font-family: 'Oswald', sans-serif;
  font-size: 9px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase;
  color: var(--dim); cursor: pointer; background: none; border: none;
  padding: 8px 0 0; transition: color 0.2s; display: flex; align-items: center; gap: 5px;
}
.sess-toggle:hover { color: var(--ih); }

.sess-list { margin-top: 8px; border-top: 1px solid var(--border); padding-top: 8px; }
.sess-row {
  display: flex; align-items: center; gap: 8px;
  padding: 4px 0; font-size: 11px; color: var(--dim);
  border-bottom: 1px solid ${t.border}55;
}
.sess-row:last-child { border-bottom: none; }
.sess-dur { margin-left: auto; font-variant-numeric: tabular-nums; }
.sess-rec {
  font-size: 9px; font-weight: 700; letter-spacing: 2px;
  color: var(--ia); border: 1px solid var(--ia);
  padding: 1px 5px; border-radius: 2px;
}

/* ── Empty states ── */
.empty { text-align: center; padding: 44px 20px; font-style: italic; color: var(--dim); font-size: 13px; letter-spacing: 1px; }
.no-realms { text-align: center; padding: 64px 20px; font-style: italic; color: var(--dim); font-size: 13px; letter-spacing: 1px; }

/* ── Dashboard ── */
.hero {
  background: var(--bg2); border: 1px solid var(--border); border-radius: 2px;
  padding: 20px; margin-bottom: 20px; position: relative; overflow: hidden;
}
.hero::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
  background: linear-gradient(to right, transparent, var(--ia), transparent);
}
.hero-lbl { font-size: 10px; font-weight: 700; letter-spacing: 4px; color: var(--dim); text-transform: uppercase; margin-bottom: 8px; }
.hero-time { font-size: 34px; font-weight: 600; color: var(--gl); font-variant-numeric: tabular-nums; margin-bottom: 4px; }
.hero-sub { font-size: 12px; font-style: italic; color: var(--dim); }

.rgrid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 24px; }
.rcard {
  background: var(--bg2); border: 1px solid var(--border);
  border-left: 2px solid transparent; border-radius: 2px;
  padding: 12px; animation: fadeUp 0.4s ease both; transition: all 0.2s;
}
.rcard:hover { border-color: var(--ih); border-left-color: var(--ih); }
.rcard-name { font-size: 11px; font-weight: 700; letter-spacing: 2px; color: var(--ia); text-transform: uppercase; margin-bottom: 6px; }
.rcard-time { font-size: 22px; font-weight: 600; color: var(--tx); font-variant-numeric: tabular-nums; margin-bottom: 4px; }
.rcard-ct { font-size: 10px; color: var(--dim); letter-spacing: 1px; }

.sec-title {
  font-size: 10px; font-weight: 700; letter-spacing: 4px; color: var(--ia);
  text-transform: uppercase; padding-bottom: 8px;
  border-bottom: 1px solid var(--border); margin-bottom: 12px;
}
.list-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 8px 0; border-bottom: 1px solid ${t.border}55; font-size: 12px;
}
.list-row:last-child { border-bottom: none; }
.list-name { color: var(--tx); letter-spacing: 1px; }
.list-val { color: var(--gd); font-variant-numeric: tabular-nums; }

/* ── Archives ── */
.arc-card {
  background: var(--bg2); border: 1px solid var(--border);
  border-left: 2px solid transparent; border-radius: 2px;
  padding: 13px 16px; margin-bottom: 10px;
  cursor: pointer; transition: all 0.2s; animation: fadeUp 0.4s ease both;
  display: flex; align-items: center; justify-content: space-between;
}
.arc-card:hover { border-color: var(--ih); border-left-color: var(--ih); }
.arc-date { font-family: 'MedievalSharp', cursive; font-size: 16px; color: var(--gold); letter-spacing: 1px; }
.arc-meta { font-size: 11px; color: var(--dim); margin-top: 3px; letter-spacing: 1px; }
.arc-time { font-size: 16px; font-weight: 600; color: var(--tx); font-variant-numeric: tabular-nums; }

.btn-back {
  font-family: 'Oswald', sans-serif;
  font-size: 10px; font-weight: 600; letter-spacing: 2px;
  padding: 7px 13px; border: 1px solid var(--border); border-radius: 2px;
  background: transparent; color: var(--dim);
  cursor: pointer; transition: all 0.2s; margin-bottom: 16px; text-transform: uppercase;
  display: inline-block;
}
.btn-back:hover { border-color: var(--ih); color: var(--ih); }

.log-realm {
  background: var(--bg2); border: 1px solid var(--border);
  border-left: 2px solid var(--ia); border-radius: 2px;
  padding: 13px; margin-bottom: 10px;
}
.log-realm-name { font-family: 'MedievalSharp', cursive; font-size: 16px; color: var(--gold); margin-bottom: 3px; }
.log-realm-time { font-size: 12px; color: var(--dim); margin-bottom: 10px; font-variant-numeric: tabular-nums; }
.log-task {
  display: flex; justify-content: space-between;
  padding: 4px 0; font-size: 12px; color: var(--tx);
  border-bottom: 1px solid ${t.border}44;
}
.log-task:last-child { border-bottom: none; }
.log-task-time { color: var(--dim); font-variant-numeric: tabular-nums; }

/* ── Toast ── */
.toast {
  position: fixed; top: 20px; left: 50%; transform: translateX(-50%);
  background: linear-gradient(135deg, ${t.bg3}, ${t.bg2});
  border: 1px solid var(--ia); border-radius: 2px;
  padding: 11px 20px; color: var(--gl);
  font-family: 'Oswald', sans-serif; font-size: 12px; font-style: italic; letter-spacing: 1px;
  display: flex; align-items: center; gap: 10px;
  z-index: 9999;
  animation: slideDown 0.4s cubic-bezier(0.34, 1.4, 0.64, 1) both;
  white-space: nowrap; max-width: calc(100vw - 40px);
  box-shadow: 0 4px 24px rgba(0,0,0,0.25);
}
.toast-crown { color: var(--ia); font-size: 15px; }

/* ── Modals ── */
.overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,0.72);
  backdrop-filter: blur(5px);
  display: flex; align-items: center; justify-content: center;
  z-index: 9000; padding: 20px;
}

.nag-modal {
  background: var(--bg2); border: 1px solid var(--ia); border-radius: 2px;
  padding: 32px 24px; text-align: center; max-width: 320px; width: 100%;
  animation: fadeUp 0.3s ease;
}
.nag-crown { font-size: 38px; color: var(--ia); animation: pulse 2s infinite; display: block; margin-bottom: 16px; }
.nag-msg { font-size: 14px; font-style: italic; color: var(--tx); letter-spacing: 1px; margin-bottom: 20px; line-height: 1.6; }

.settings-modal {
  background: var(--bg2); border: 1px solid var(--border); border-radius: 2px;
  padding: 26px 22px; max-width: 480px; width: 100%;
  max-height: 90vh; overflow-y: auto; animation: fadeUp 0.3s ease;
}
.settings-title {
  font-family: 'MedievalSharp', cursive;
  font-size: 24px; color: var(--ia); text-align: center; letter-spacing: 3px; margin-bottom: 22px;
}
.settings-sec { font-size: 9px; font-weight: 700; letter-spacing: 4px; color: var(--dim); text-transform: uppercase; margin-bottom: 11px; }

.pgrid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 22px; }
.pcard {
  background: var(--bg3); border: 2px solid var(--border); border-radius: 2px;
  padding: 16px; text-align: center; cursor: pointer; transition: all 0.2s;
}
.pcard.on { border-color: var(--ia); background: ${t.interactive}18; }
.pcard:hover:not(.on) { border-color: var(--ih); }
.pcard-icon { font-size: 28px; color: var(--ia); display: block; margin-bottom: 8px; }
.pcard-name { font-size: 12px; font-weight: 700; letter-spacing: 2px; color: var(--tx); margin-bottom: 4px; }
.pcard-desc { font-size: 10px; color: var(--dim); font-style: italic; }

.tgrid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 22px; }
.tcard {
  background: var(--bg3); border: 2px solid var(--border); border-radius: 2px;
  padding: 11px; cursor: pointer; transition: all 0.2s;
}
.tcard.on { border-color: var(--ia); }
.tcard:hover:not(.on) { border-color: var(--ih); }
.tswatches { display: flex; gap: 4px; margin-bottom: 8px; }
.tswatch { width: 20px; height: 20px; border-radius: 2px; border: 1px solid rgba(128,128,128,0.2); }
.tname { font-size: 10px; font-weight: 600; letter-spacing: 1px; color: var(--tx); }

.confirm-modal {
  background: var(--bg2); border: 1px solid var(--ia); border-radius: 2px;
  padding: 24px; max-width: 320px; width: 100%; animation: fadeUp 0.3s ease;
}
.confirm-msg { font-size: 14px; font-style: italic; color: var(--tx); letter-spacing: 1px; margin-bottom: 20px; line-height: 1.6; }
.confirm-btns { display: flex; gap: 10px; justify-content: flex-end; }

.btn-close-settings {
  display: block; width: 100%;
  font-family: 'Oswald', sans-serif;
  font-size: 12px; font-weight: 700; letter-spacing: 3px; padding: 12px;
  border: 1px solid var(--ia); border-radius: 2px;
  background: linear-gradient(135deg, ${t.interactive}33, ${t.interactive}1a);
  color: var(--ia); cursor: pointer; transition: all 0.2s; text-transform: uppercase;
}
.btn-close-settings:hover { background: linear-gradient(135deg, ${t.interactive}55, ${t.interactive}33); color: var(--ih); transform: translateY(-1px); }

.sec-gap { margin-bottom: 24px; }

/* ── Priority ── */
@keyframes p5glow {
  0%,100% { box-shadow: 0 0 6px #d4303044, 0 0 18px #d4303022; }
  50%      { box-shadow: 0 0 16px #d43030aa, 0 0 40px #d4303055; }
}
.qcard.p5 {
  animation: fadeUp 0.4s ease both, p5glow 2s infinite ease-in-out;
  border-left-color: #d43030 !important;
  border-color: #d4303055;
}
.qcard.p5.active { border-color: #d4303077; }

.priority-badge {
  font-family: 'Oswald', sans-serif;
  font-size: 11px; font-weight: 700; letter-spacing: 1px;
  cursor: pointer; padding: 2px 7px; border-radius: 2px;
  border: 1px solid currentColor; background: transparent;
  transition: all 0.2s; line-height: 1.4;
}
.priority-badge:hover { opacity: 0.75; transform: translateY(-1px); }

.priority-picker { display: flex; gap: 5px; margin-top: 8px; flex-wrap: wrap; align-items: center; padding-top: 8px; border-top: 1px solid var(--border); }
.priority-opt {
  font-family: 'Oswald', sans-serif;
  font-size: 10px; font-weight: 700; letter-spacing: 1px;
  padding: 3px 10px; border-radius: 2px; border: 1px solid currentColor;
  cursor: pointer; transition: all 0.2s; line-height: 1.4;
}
.priority-opt:hover { opacity: 0.8; transform: translateY(-1px); }
.priority-auto { font-size: 9px; color: var(--dim); font-style: italic; align-self: center; letter-spacing: 1px; }
`
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function RoyalGuard() {
  const [data, setData] = useState<AppData>(() => loadData())
  const [view, setView] = useState<'realms' | 'dash' | 'archives'>('realms')
  const [, forceUpdate] = useState(0)
  const [toast, setToast] = useState<string | null>(null)
  const [showNag, setShowNag] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [showAddRealm, setShowAddRealm] = useState(false)
  const [showAddQuest, setShowAddQuest] = useState(false)
  const [realmName, setRealmName] = useState('')
  const [questName, setQuestName] = useState('')
  const [confirm, setConfirm] = useState<{ msg: string; fn: () => void } | null>(null)
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const [archiveDate, setArchiveDate] = useState<string | null>(null)
  const [priorityPicker, setPriorityPicker] = useState<string | null>(null)

  const realmRef = useRef<HTMLInputElement>(null)
  const questRef  = useRef<HTMLInputElement>(null)
  const nagRef    = useRef<ReturnType<typeof setInterval> | null>(null)
  const midRef    = useRef<ReturnType<typeof setTimeout>  | null>(null)
  const toastRef  = useRef<ReturnType<typeof setTimeout>  | null>(null)
  const dataRef   = useRef(data)

  const p     = PERSONAS[data.persona as PersonaKey]
  const theme = THEMES[data.theme as ThemeKey] ?? THEMES.ivory

  useEffect(() => { saveData(data) }, [data])
  useEffect(() => { dataRef.current = data }, [data])

  useEffect(() => {
    if (typeof window === 'undefined') return
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {})
    }
    if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }, [])

  useEffect(() => {
    const id = setInterval(() => forceUpdate(n => n + 1), 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (showAddRealm) setTimeout(() => realmRef.current?.focus(), 50)
  }, [showAddRealm])
  useEffect(() => {
    if (showAddQuest) setTimeout(() => questRef.current?.focus(), 50)
  }, [showAddQuest])

  const toast$ = useCallback((msg: string) => {
    setToast(msg)
    if (toastRef.current) clearTimeout(toastRef.current)
    toastRef.current = setTimeout(() => setToast(null), 3500)
  }, [])

  useEffect(() => {
    if (nagRef.current) clearInterval(nagRef.current)
    if (data.nagEnabled && !data.activeTaskId) {
      nagRef.current = setInterval(() => {
        setShowNag(true)
        if (typeof Notification === 'undefined') return
        const persona = PERSONAS[dataRef.current.persona as PersonaKey]
        const fireNotif = () => {
          if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
            navigator.serviceWorker.controller.postMessage({
              type: 'show-notification',
              title: persona.title,
              body: persona.nagPopup,
            })
          } else {
            const n = new Notification(persona.title, { body: persona.nagPopup, icon: '/icon.svg' })
            n.onclick = () => { window.focus(); n.close() }
          }
        }
        if (Notification.permission === 'granted') {
          fireNotif()
        } else if (Notification.permission === 'default') {
          Notification.requestPermission().then(perm => { if (perm === 'granted') fireNotif() })
        }
      }, 5 * 60 * 1000)
    }
    return () => { if (nagRef.current) clearInterval(nagRef.current) }
  }, [data.nagEnabled, data.activeTaskId])

  const sealDay = useCallback((d: AppData): AppData => {
    const date = todayStr()
    let total = 0
    const tabs: DailyLogRealm[] = []
    for (const tab of d.tabs) {
      let tTime = 0
      const tasks: DailyLogTask[] = []
      for (const task of tab.tasks) {
        const dayTime = task.sessions
          .filter(s => new Date(s.start).toISOString().slice(0, 10) === date)
          .reduce((a, s) => a + s.duration, 0)
        if (dayTime > 0) {
          tTime += dayTime
          tasks.push({
            id: task.id, name: task.name, totalTime: dayTime,
            sessions: task.sessions.filter(s => new Date(s.start).toISOString().slice(0, 10) === date).length,
          })
        }
      }
      if (tTime > 0) { total += tTime; tabs.push({ id: tab.id, name: tab.name, totalTime: tTime, tasks }) }
    }
    if (total === 0) return d
    return { ...d, dailyLogs: { ...d.dailyLogs, [date]: { date, totalTime: total, tabs } } }
  }, [])

  useEffect(() => {
    function schedule() {
      midRef.current = setTimeout(() => { setData(prev => sealDay(prev)); schedule() }, msToMidnight())
    }
    schedule()
    return () => { if (midRef.current) clearTimeout(midRef.current) }
  }, [sealDay])

  const activeTask  = data.tabs.flatMap(t => t.tasks).find(t => t.id === data.activeTaskId) ?? null
  const activeRealm = activeTask ? data.tabs.find(tab => tab.tasks.some(t => t.id === data.activeTaskId)) : null
  const elapsed     = activeTask?.startedAt != null ? Date.now() - activeTask.startedAt : 0
  const selectedRealm = data.tabs.find(t => t.id === data.selectedRealmId) ?? data.tabs[0] ?? null

  const stopTaskInState = useCallback((prev: AppData, taskId: string): AppData => {
    const now = Date.now()
    let recordFired = false
    const tabs = prev.tabs.map(tab => ({
      ...tab,
      tasks: tab.tasks.map(task => {
        if (task.id !== taskId || task.startedAt == null) return task
        const duration = now - task.startedAt
        const session: Session = { start: task.startedAt, end: now, duration }
        const isFirst  = task.sessions.length === 0
        const isRecord = !isFirst && (task.bestTime === null || duration < task.bestTime)
        const newBest  = isFirst ? duration : task.bestTime === null ? duration : Math.min(task.bestTime, duration)
        const today    = todayStr()
        const lastDate = task.lastDate != null ? new Date(task.lastDate).toISOString().slice(0, 10) : null
        let streak = task.streak
        if (lastDate === today) streak = task.streak
        else if (lastDate === yesterdayStr()) streak = task.streak + 1
        else streak = 1
        if (isRecord && !recordFired) {
          recordFired = true
          setTimeout(() => toast$(PERSONAS[prev.persona as PersonaKey].newRecord), 80)
        }
        return { ...task, sessions: [...task.sessions, session], totalTime: task.totalTime + duration, bestTime: newBest, streak, lastDate: now, startedAt: null }
      }),
    }))
    return { ...prev, tabs, activeTaskId: null }
  }, [toast$])

  const stopTask = useCallback((taskId: string) => {
    setData(prev => stopTaskInState(prev, taskId))
  }, [stopTaskInState])

  const startTask = useCallback((taskId: string) => {
    setData(prev => {
      let next = prev
      if (prev.activeTaskId && prev.activeTaskId !== taskId) {
        next = stopTaskInState(prev, prev.activeTaskId)
      }
      const tabs = next.tabs.map(tab => ({
        ...tab,
        tasks: tab.tasks.map(task => task.id === taskId ? { ...task, startedAt: Date.now() } : task),
      }))
      return { ...next, tabs, activeTaskId: taskId }
    })
    setTimeout(() => toast$(PERSONAS[data.persona as PersonaKey].timerStart), 0)
  }, [data.persona, stopTaskInState, toast$])

  const addRealm = useCallback(() => {
    const name = realmName.trim()
    if (!name) return
    const id = genId()
    setData(prev => ({ ...prev, tabs: [...prev.tabs, { id, name, tasks: [] }], selectedRealmId: id }))
    setRealmName('')
    setShowAddRealm(false)
  }, [realmName])

  const deleteRealm = useCallback((realmId: string) => {
    setData(prev => {
      const realm = prev.tabs.find(t => t.id === realmId)
      if (!realm) return prev
      let next = prev
      if (prev.activeTaskId && realm.tasks.some(t => t.id === prev.activeTaskId)) {
        next = stopTaskInState(prev, prev.activeTaskId)
      }
      const tabs  = next.tabs.filter(t => t.id !== realmId)
      const selId = next.selectedRealmId === realmId ? (tabs[0]?.id ?? null) : next.selectedRealmId
      return { ...next, tabs, selectedRealmId: selId }
    })
  }, [stopTaskInState])

  const addQuest = useCallback(() => {
    const name = questName.trim()
    if (!name || !selectedRealm) return
    const id = genId()
    setData(prev => ({
      ...prev,
      tabs: prev.tabs.map(tab =>
        tab.id !== (prev.selectedRealmId ?? prev.tabs[0]?.id)
          ? tab
          : {
              ...tab,
              tasks: [...tab.tasks, {
                id, name, sessions: [], bestTime: null, totalTime: 0,
                streak: 0, lastDate: null, startedAt: null, createdAt: Date.now(), priority: 1,
              }],
            }
      ),
    }))
    setQuestName('')
    setShowAddQuest(false)
  }, [questName, selectedRealm])

  const deleteQuest = useCallback((questId: string) => {
    setData(prev => {
      const next = prev.activeTaskId === questId ? { ...prev, activeTaskId: null } : prev
      return { ...next, tabs: next.tabs.map(tab => ({ ...tab, tasks: tab.tasks.filter(t => t.id !== questId) })) }
    })
  }, [])

  const setPriority = useCallback((taskId: string, priority: number) => {
    setData(prev => ({
      ...prev,
      tabs: prev.tabs.map(tab => ({
        ...tab,
        tasks: tab.tasks.map(t => t.id === taskId ? { ...t, priority } : t),
      })),
    }))
  }, [])

  const toggleNag = useCallback(() => {
    setData(prev => {
      const on = !prev.nagEnabled
      setTimeout(() => toast$(PERSONAS[prev.persona as PersonaKey][on ? 'bellOn' : 'bellOff']), 0)
      return { ...prev, nagEnabled: on }
    })
  }, [toast$])

  const exportData = useCallback(() => {
    const obj = { exportedAt: new Date().toISOString(), app: p.title, dailyLogs: data.dailyLogs, tabs: data.tabs }
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href = url; a.download = `royal-guard-${todayStr()}.json`; a.click()
    URL.revokeObjectURL(url)
    toast$(p.exportMsg)
  }, [data, p, toast$])

  const allTasks   = data.tabs.flatMap(t => t.tasks)
  const totalTime  = allTasks.reduce((a, t) => a + t.totalTime, 0) + elapsed
  const realmTimes = data.tabs.map(tab => ({ ...tab, time: tab.tasks.reduce((a, t) => a + t.totalTime, 0) })).filter(t => t.time > 0)
  const topRecords = [...allTasks].sort((a, b) => b.sessions.length - a.sessions.length).slice(0, 5)
  const topStreaks  = [...allTasks].filter(t => t.streak > 0).sort((a, b) => b.streak - a.streak).slice(0, 5)

  const archiveLogs = Object.values(data.dailyLogs).sort((a, b) => b.date.localeCompare(a.date))
  const detailLog   = archiveDate ? data.dailyLogs[archiveDate] : null
  const css         = buildCSS(theme)

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {toast && (
        <div className="toast">
          <span className="toast-crown">♕</span>
          {toast}
        </div>
      )}

      {showNag && (
        <div className="overlay" onClick={() => setShowNag(false)}>
          <div className="nag-modal" onClick={e => e.stopPropagation()}>
            <span className="nag-crown">♕</span>
            <div className="nag-msg">{p.nagPopup}</div>
            <button className="btn-gold" onClick={() => setShowNag(false)}>{p.nagDismiss}</button>
          </div>
        </div>
      )}

      {confirm && (
        <div className="overlay" onClick={() => setConfirm(null)}>
          <div className="confirm-modal" onClick={e => e.stopPropagation()}>
            <div className="confirm-msg">{confirm.msg}</div>
            <div className="confirm-btns">
              <button className="btn-ghost" onClick={() => setConfirm(null)}>{p.cancel}</button>
              <button className="btn-gold" onClick={() => { confirm.fn(); setConfirm(null) }}>{p.submit}</button>
            </div>
          </div>
        </div>
      )}

      {showSettings && (
        <div className="overlay" onClick={() => setShowSettings(false)}>
          <div className="settings-modal" onClick={e => e.stopPropagation()}>
            <div className="settings-title">SETTINGS</div>

            <div className="settings-sec">PERSONA</div>
            <div className="pgrid">
              {(['guard', 'maiden'] as const).map(pk => (
                <div
                  key={pk}
                  className={`pcard${data.persona === pk ? ' on' : ''}`}
                  onClick={() => setData(prev => ({ ...prev, persona: pk }))}
                >
                  <span className="pcard-icon">{PERSONAS[pk].icon}</span>
                  <div className="pcard-name">{pk === 'guard' ? 'ROYAL GUARD' : 'ROYAL MAIDEN'}</div>
                  <div className="pcard-desc">{PERSONAS[pk].description}</div>
                </div>
              ))}
            </div>

            <div className="settings-sec">THEME</div>
            <div className="tgrid">
              {(Object.entries(THEMES) as [ThemeKey, Theme][]).map(([key, th]) => (
                <div
                  key={key}
                  className={`tcard${data.theme === key ? ' on' : ''}`}
                  onClick={() => setData(prev => ({ ...prev, theme: key }))}
                >
                  <div className="tswatches">
                    <div className="tswatch" style={{ background: th.bg }} />
                    <div className="tswatch" style={{ background: th.interactive }} />
                    <div className="tswatch" style={{ background: th.hover }} />
                    <div className="tswatch" style={{ background: th.text }} />
                  </div>
                  <div className="tname">{th.label}</div>
                </div>
              ))}
            </div>

            <button className="btn-close-settings" onClick={() => setShowSettings(false)}>CLOSE</button>
          </div>
        </div>
      )}

      <div className="app">
        <div className="hdr">
          <div className="hdr-l">
            <div className="hdr-crown">♕</div>
            <div>
              <div className="app-title">{p.title}</div>
              <div className="app-sub">{p.subtitle}</div>
            </div>
          </div>
          <div className="hdr-r">
            <button className={`pill${data.nagEnabled ? ' on' : ''}`} onClick={toggleNag}>
              {data.nagEnabled ? 'BELL ON' : 'BELL OFF'}
            </button>
            <button className="pill" onClick={exportData}>EXPORT</button>
            <button className="pill gear" onClick={() => setShowSettings(true)}>⚙</button>
          </div>
        </div>

        <div className="orn">
          <div className="orn-line" />
          <div className="orn-dia">♦</div>
          <div className="orn-line r" />
        </div>

        {activeTask && activeRealm && (
          <div className="abar">
            <div className="abar-info">
              <div className="abar-names">
                <div className="abar-task">{activeTask.name}</div>
                <div className="abar-realm">{activeRealm.name}</div>
              </div>
              <div className="abar-timer">{fmt(elapsed)}</div>
            </div>
            <button className="btn-stop" onClick={() => { stopTask(data.activeTaskId!); toast$(p.timerStop) }}>
              {p.stop}
            </button>
          </div>
        )}

        <div className="nav">
          {(['realms', 'dash', 'archives'] as const).map((v, i) => (
            <button key={v} className={`nav-btn${view === v ? ' on' : ''}`} onClick={() => setView(v)}>
              {p.nav[i]}
            </button>
          ))}
        </div>

        {view === 'realms' && (
          <>
            <div className="subnav">
              {data.tabs.map(tab => (
                <button
                  key={tab.id}
                  className={`rtab${selectedRealm?.id === tab.id ? ' on' : ''}`}
                  onClick={() => setData(prev => ({ ...prev, selectedRealmId: tab.id }))}
                >
                  <span className="rtab-name">{tab.name}</span>
                  <button
                    className="rtab-x"
                    onClick={e => {
                      e.stopPropagation()
                      setConfirm({ msg: p.deleteRealmConfirm, fn: () => deleteRealm(tab.id) })
                    }}
                  >x</button>
                </button>
              ))}
              <button className="btn-add-realm" onClick={() => setShowAddRealm(v => !v)}>+</button>
            </div>

            {showAddRealm && (
              <div className="form-wrap">
                <div className="form-label">{p.addRealmPrompt}</div>
                <div className="form-row">
                  <input
                    ref={realmRef} className="form-input" value={realmName}
                    onChange={e => setRealmName(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') addRealm() }}
                  />
                  <button className="btn-gold" onClick={addRealm}>{p.submit}</button>
                  <button className="btn-ghost" onClick={() => { setShowAddRealm(false); setRealmName('') }}>{p.cancel}</button>
                </div>
              </div>
            )}
          </>
        )}

        <div className="content">

          {/* ── MISSIONS VIEW ── */}
          {view === 'realms' && (
            data.tabs.length === 0 ? (
              <div className="no-realms">{p.noRealms}</div>
            ) : selectedRealm ? (
              <>
                <div className="realm-hdr">
                  <div className="realm-title">{selectedRealm.name}</div>
                  <button className="btn-add-quest" onClick={() => setShowAddQuest(v => !v)}>
                    + {p.taskSingular}
                  </button>
                </div>

                {showAddQuest && (
                  <div className="form-wrap inline">
                    <div className="form-label">{p.addQuestPrompt}</div>
                    <div className="form-row">
                      <input
                        ref={questRef} className="form-input" value={questName}
                        onChange={e => setQuestName(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter') addQuest() }}
                      />
                      <button className="btn-gold" onClick={addQuest}>{p.submit}</button>
                      <button className="btn-ghost" onClick={() => { setShowAddQuest(false); setQuestName('') }}>{p.cancel}</button>
                    </div>
                  </div>
                )}

                {selectedRealm.tasks.length === 0 ? (
                  <div className="empty">{p.emptyQuests}</div>
                ) : (
                  [...selectedRealm.tasks]
                    .sort((a, b) => {
                      const now = Date.now(); const tenH = 36000000
                      const ep = (t: Task) => (t.createdAt != null && (now - t.createdAt) > tenH) ? 5 : (t.priority ?? 1)
                      return ep(b) - ep(a)
                    })
                    .map((task, i) => {
                    const isActive = task.id === data.activeTaskId
                    const live     = isActive && task.startedAt != null ? Date.now() - task.startedAt : 0
                    const isExp    = expanded[task.id]
                    const lastFive = [...task.sessions].reverse().slice(0, 5)
                    const age      = task.createdAt != null ? Date.now() - task.createdAt : null
                    const isAutoP5 = age != null && age > 36000000
                    const effectivePriority = isAutoP5 ? 5 : (task.priority ?? 1)
                    const isP5     = effectivePriority === 5
                    const pColor   = PRIORITY_COLORS[effectivePriority]
                    const isPicking = priorityPicker === task.id

                    return (
                      <div
                        key={task.id}
                        className={`qcard${isActive ? ' active' : ''}${isP5 ? ' p5' : ''}`}
                        style={{ animationDelay: isP5 ? `${i * 60}ms, ${i * 60 + 400}ms` : `${i * 60}ms` }}
                      >
                        <div className="qtop">
                          <div className="qname">{task.name}</div>
                          <button
                            className="qdel"
                            onClick={() => setConfirm({ msg: p.deleteQuestConfirm, fn: () => deleteQuest(task.id) })}
                          >x</button>
                        </div>

                        <div className="stats">
                          <div className="stat">
                            <div className="slbl">TOTAL</div>
                            <div className="sval">{fmt(task.totalTime + live)}</div>
                          </div>
                          <div className="stat">
                            <div className="slbl">SESSIONS</div>
                            <div className="sval">{task.sessions.length}</div>
                          </div>
                          <div className="stat">
                            <div className="slbl">RECORD</div>
                            <div className="sval">{task.bestTime != null ? fmt(task.bestTime) : '—'}</div>
                          </div>
                          <div className="stat">
                            <div className="slbl">STREAK</div>
                            <div className="sval">{task.streak > 0 ? `${task.streak}d` : '—'}</div>
                          </div>
                          <div className="stat">
                            <div className="slbl">OPEN</div>
                            <div className="sval open-val">{age != null ? fmtAge(age) : '—'}</div>
                          </div>
                          <div className="stat">
                            <div className="slbl">PRIORITY</div>
                            <button
                              className="priority-badge"
                              style={{ color: pColor, borderColor: pColor }}
                              onClick={() => setPriorityPicker(isPicking ? null : task.id)}
                            >P{effectivePriority}</button>
                          </div>
                        </div>
                        {isPicking && (
                          <div className="priority-picker">
                            {[1, 2, 3, 4, 5].map(lvl => (
                              <button
                                key={lvl}
                                className="priority-opt"
                                style={{
                                  color: PRIORITY_COLORS[lvl],
                                  borderColor: PRIORITY_COLORS[lvl],
                                  background: task.priority === lvl ? `${PRIORITY_COLORS[lvl]}22` : 'transparent',
                                }}
                                onClick={() => { setPriority(task.id, lvl); setPriorityPicker(null) }}
                              >P{lvl}</button>
                            ))}
                            {isAutoP5 && <span className="priority-auto">auto (10h+)</span>}
                          </div>
                        )}

                        <div className="action">
                          {isActive ? (
                            <>
                              <div className="live-timer">{fmt(live)}</div>
                              <button className="btn-stop" onClick={() => { stopTask(task.id); toast$(p.timerStop) }}>
                                {p.stop}
                              </button>
                            </>
                          ) : (
                            <button className="btn-begin" onClick={() => startTask(task.id)}>
                              {p.start}
                            </button>
                          )}
                        </div>

                        {task.sessions.length > 0 && (
                          <>
                            <button
                              className="sess-toggle"
                              onClick={() => setExpanded(prev => ({ ...prev, [task.id]: !prev[task.id] }))}
                            >
                              SESSION HISTORY {isExp ? '▲' : '▼'}
                            </button>
                            {isExp && (
                              <div className="sess-list">
                                {lastFive.map((s, si) => (
                                  <div key={si} className="sess-row">
                                    <span>{fmtDateTime(s.start)}</span>
                                    {task.sessions.length > 1 && s.duration === task.bestTime && (
                                      <span className="sess-rec">RECORD</span>
                                    )}
                                    <span className="sess-dur">{fmt(s.duration)}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    )
                  })
                )}
              </>
            ) : null
          )}

          {/* ── DASHBOARD VIEW ── */}
          {view === 'dash' && (
            <>
              <div className="hero">
                <div className="hero-lbl">TOTAL TIME SERVED</div>
                <div className="hero-time">{fmt(totalTime)}</div>
                <div className="hero-sub">
                  {allTasks.length} {p.tasksWord.toLowerCase()} across {data.tabs.length} {p.tabsWord.toLowerCase()}
                </div>
              </div>

              {realmTimes.length === 0 ? (
                <div className="empty">{p.emptyDashboard}</div>
              ) : (
                <div className="rgrid">
                  {realmTimes.map((tab, i) => (
                    <div key={tab.id} className="rcard" style={{ animationDelay: `${i * 80}ms` }}>
                      <div className="rcard-name">{tab.name}</div>
                      <div className="rcard-time">{fmt(tab.time)}</div>
                      <div className="rcard-ct">{tab.tasks.length} {p.tasksWord.toLowerCase()}</div>
                    </div>
                  ))}
                </div>
              )}

              {topRecords.length > 0 && (
                <div className="sec-gap">
                  <div className="sec-title">RECORDS</div>
                  {topRecords.map(task => (
                    <div key={task.id} className="list-row">
                      <span className="list-name">{task.name}</span>
                      <span className="list-val">{task.bestTime != null ? fmt(task.bestTime) : '—'}</span>
                    </div>
                  ))}
                </div>
              )}

              {topStreaks.length > 0 && (
                <div>
                  <div className="sec-title">STREAKS</div>
                  {topStreaks.map(task => (
                    <div key={task.id} className="list-row">
                      <span className="list-name">{task.name}</span>
                      <span className="list-val">{task.streak}d</span>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* ── ARCHIVES VIEW ── */}
          {view === 'archives' && (
            archiveDate && detailLog ? (
              <>
                <button className="btn-back" onClick={() => setArchiveDate(null)}>← BACK</button>
                <div className="hero" style={{ marginBottom: 16 }}>
                  <div className="hero-lbl">{detailLog.date}</div>
                  <div className="hero-time">{fmt(detailLog.totalTime)}</div>
                </div>
                {detailLog.tabs.map(tab => (
                  <div key={tab.id} className="log-realm">
                    <div className="log-realm-name">{tab.name}</div>
                    <div className="log-realm-time">{fmt(tab.totalTime)}</div>
                    {tab.tasks.map(task => (
                      <div key={task.id} className="log-task">
                        <span>{task.name}</span>
                        <span className="log-task-time">{fmt(task.totalTime)}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </>
            ) : archiveLogs.length === 0 ? (
              <div className="empty">{p.noArchives}</div>
            ) : (
              archiveLogs.map((log, i) => (
                <div
                  key={log.date} className="arc-card"
                  style={{ animationDelay: `${i * 60}ms` }}
                  onClick={() => setArchiveDate(log.date)}
                >
                  <div>
                    <div className="arc-date">{log.date}</div>
                    <div className="arc-meta">{log.tabs.length} {p.tabsWord.toLowerCase()} active</div>
                  </div>
                  <div className="arc-time">{fmt(log.totalTime)}</div>
                </div>
              ))
            )
          )}

        </div>
      </div>
    </>
  )
}
