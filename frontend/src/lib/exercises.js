import { EXDB as BASE_EXDB } from './exercises-data.js'
import { CALISTHENICS_EX } from './calisthenics-data.js'
import { t } from './i18n.js'

export { CALISTHENICS_EX }
export const EXDB = [...BASE_EXDB, ...CALISTHENICS_EX]
export const EXIDX = {}
EXDB.forEach(e => { EXIDX[e.id] = e })
export const BODYPARTS = [...new Set(EXDB.map(e => e.bp))].sort()

// Calisthenics equipment taxonomy — surfaced in Library, Exercise Picker and Coach Intake.
export const CALISTHENICS_GEAR = [
  'body weight', 'pull-up bar', 'gymnastic rings', 'dip bars',
  'parallettes', 'wall', 'band', 'weight vest', 'weighted'
]

// Upstream exercises that are isometric holds by nature (should default to Time mode when added).
const UPSTREAM_TIMED_IDS = new Set([
  '3296', '3297', '3298', '3299', '3300', '3301', '3302', '3314',
  '3419', '3420', '0464', '1775', '2135', '3544', '3663', '3665'
])

// Infer calisthenics gear tags for upstream bodyweight exercises so filters like
// "pull-up bar", "dip bars" or "gymnastic rings" surface both the curated pack and upstream hits.
export function gearOf(ex) {
  if (!ex) return []
  if (Array.isArray(ex.gear) && ex.gear.length) return ex.gear
  const out = new Set()
  if (ex.eq) out.add(ex.eq)
  const n = (ex.n || '').toLowerCase()
  if (ex.eq === 'body weight' || ex.eq === 'weighted' || ex.eq === 'assisted' || ex.eq === 'band') {
    if (/pull-?up|chin-?up|muscle-?up|hanging|front lever|back lever|skin the cat/.test(n)) out.add('pull-up bar')
    if (/ring\b|rings\b|straps|suspended/.test(n)) out.add('gymnastic rings')
    if (/\bdip\b|\bdips\b|parallel bar/.test(n) && !/bench|floor|ring/.test(n)) out.add('dip bars')
    if (/l-sit|v-sit|planche/.test(n)) out.add('parallettes')
    if (/\bwall\b|handstand/.test(n)) out.add('wall')
    if (ex.eq === 'weighted') out.add('weight vest')
  }
  return [...out]
}

export function isCalisthenics(ex) {
  if (!ex) return false
  if (ex.cal) return true
  return ['body weight', 'weighted', 'assisted', 'band', 'pull-up bar', 'gymnastic rings', 'dip bars', 'parallettes', 'wall', 'weight vest'].includes(ex.eq)
}

export function matchesEquipment(ex, eq) {
  if (!eq) return true
  if (ex.eq === eq) return true
  return gearOf(ex).includes(eq)
}

export function isDefaultTimed(idOrEx) {
  const ex = typeof idOrEx === 'string' ? EXIDX[idOrEx] : idOrEx
  if (!ex) return false
  if (ex.defaultMode === 'time') return true
  return UPSTREAM_TIMED_IDS.has(ex.id)
}

// Equipment options present in a given list of exercises, most common first (issue #6).
// Deriving them from the *already filtered* list keeps the chip row short and means
// every body-part × equipment combination on screen has results behind it.
// When `calisthenicsOnly` is true, gear tags (pull-up bar, rings, dip bars, parallettes, wall)
// are counted too so calisthenics athletes can filter by their actual setup.
export function equipmentOf(list, { calisthenicsOnly = false } = {}) {
  const c = {}
  list.forEach(e => {
    const tags = calisthenicsOnly ? gearOf(e) : (e.eq ? [e.eq] : [])
    tags.forEach(g => {
      if (calisthenicsOnly && !CALISTHENICS_GEAR.includes(g)) return
      c[g] = (c[g] || 0) + 1
    })
  })
  return Object.keys(c).sort((a, b) => c[b] - c[a] || (a < b ? -1 : 1))
}

// Custom (user-created) exercises live in synced state S.customEx (issue #11) and are
// merged into the id index here so every EXIDX[id] lookup keeps working unchanged.
let customIds = []
export function registerCustom(list) {
  customIds.forEach(id => delete EXIDX[id])
  customIds = (list || []).map(e => e.id)
  ;(list || []).forEach(e => { EXIDX[e.id] = e })
}
// Full searchable catalogue — customs first so your own exercises are easy to find.
export const allExercises = st => [...(st.customEx || []), ...EXDB]

// Media normally sits next to the app (img/ and gif/, mounted into the web container).
// A build can point them somewhere else — the demo build pulls them off a CDN instead of
// shipping ~140 MB of images into the deployment.
const IMG_BASE = import.meta.env.VITE_IMG_BASE || 'img/'
const GIF_BASE = import.meta.env.VITE_GIF_BASE || 'gif/'
export const imgSrc = ex => IMG_BASE + ex.img
export const gifSrc = ex => GIF_BASE + ex.gif

// Cardio exercises log time + speed instead of weight × reps.
export const isCardio = idOrEx => (typeof idOrEx === 'string' ? EXIDX[idOrEx] : idOrEx)?.bp === 'cardio'

// An id that resolves to nothing — a plan file built against a different exercise dataset,
// a custom exercise deleted on another device before the sync arrived — still has to
// render. A placeholder keeps it visible (and removable) instead of taking the whole view
// down on the first `ex.n`.
export const exOr = id => EXIDX[id] ||
  { id, n: t('Unknown exercise'), bp: '', tg: '', eq: '', sm: [], st: [], missing: true }
