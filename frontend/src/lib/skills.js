// Calisthenics skill trees & progression ladders.
//
// In calisthenics, progressing from "incline push-up" to "pseudo planche push-up" or from
// "tuck front lever" to "straddle front lever" is not a 2.5 kg plate jump — it is stepping
// to the next leverage variation once you master the current one cleanly.
//
// Everything here is pure over the state object `S`, mirroring lib/progression.js: nothing
// stores separate unlock flags that could drift out of sync with the actual workout log.

import { EXIDX } from './exercises.js'
import { modeOf, fmtSec } from './history.js'

// Nine core calisthenics skill trees. Every rung references a real exercise id in EXIDX
// (either upstream EXDB or CALISTHENICS_EX), with an objective mastery standard.
export const SKILL_TREES = [
  {
    id: 'pullup',
    name: 'Pull-up',
    icon: 'pullup',
    category: 'Pull',
    summary: 'Scapular control and hangs through strict pull-ups to archer and one-arm work.',
    rungs: [
      { id: '0688', mode: 'reps', mastery: { sets: 3, reps: 12 }, cue: 'Straight arms; depress and pack shoulders cleanly' },
      { id: 'cal_dead_hang', mode: 'time', mastery: { sets: 3, sec: 45 }, cue: 'Relaxed grip endurance without swinging' },
      { id: '0970', mode: 'reps', mastery: { sets: 3, reps: 10 }, cue: 'Full dead hang at bottom, chin clear at top' },
      { id: 'cal_negative_pullup', mode: 'reps', mastery: { sets: 3, reps: 6 }, cue: 'Smooth 5-second eccentric from chin over bar to lockout' },
      { id: '0652', mode: 'reps', mastery: { sets: 3, reps: 10 }, cue: 'Strict dead-hang pull-ups, zero kipping' },
      { id: 'cal_chest_to_bar', mode: 'reps', mastery: { sets: 3, reps: 8 }, cue: 'Lower chest touches the bar on every rep' },
      { id: '3418', mode: 'reps', mastery: { sets: 3, reps: 6 }, cue: 'Legs held horizontal throughout the pull' },
      { id: '3293', mode: 'reps', mastery: { sets: 3, reps: 6 }, cue: 'Keep the assisting arm locked straight each side' },
      { id: '0638', mode: 'reps', mastery: { sets: 3, reps: 3 }, cue: 'Controlled full-ROM unilateral pull' }
    ]
  },
  {
    id: 'dip',
    name: 'Dip',
    icon: 'figureStrength',
    category: 'Push',
    summary: 'Support stability through parallel bar and gymnastic ring dips to straight-bar mastery.',
    rungs: [
      { id: 'cal_dip_support', mode: 'time', mastery: { sets: 3, sec: 30 }, cue: 'Locked elbows, shoulders pushed strongly down' },
      { id: 'cal_band_dip', mode: 'reps', mastery: { sets: 3, reps: 10 }, cue: 'Shoulders drop below elbows with zero shrugging' },
      { id: 'cal_negative_dip', mode: 'reps', mastery: { sets: 3, reps: 6 }, cue: 'Controlled 4–5 second descent to deep bottom' },
      { id: '0251', mode: 'reps', mastery: { sets: 3, reps: 12 }, cue: 'Full lockout at top, 90°+ bend at bottom' },
      { id: 'cal_ring_support', mode: 'time', mastery: { sets: 3, sec: 30 }, cue: 'Rings tight to hips, straps clear of forearms' },
      { id: '0677', mode: 'reps', mastery: { sets: 3, reps: 8 }, cue: 'Stable rings with slight turn-out at lockout' },
      { id: '2462', mode: 'reps', mastery: { sets: 3, reps: 8 }, cue: 'Chest touches the bar; key prerequisite for muscle-ups' },
      { id: '3288', mode: 'reps', mastery: { sets: 3, reps: 6 }, cue: 'Controlled dip behind the back with open shoulders' }
    ]
  },
  {
    id: 'pushup',
    name: 'Push-up',
    icon: 'arm',
    category: 'Push',
    summary: 'Horizontal pushing from incline to rings, archer and pseudo-planche strength.',
    rungs: [
      { id: '0493', mode: 'reps', mastery: { sets: 3, reps: 15 }, cue: 'Rigid hollow body line from head to heels' },
      { id: '0662', mode: 'reps', mastery: { sets: 3, reps: 15 }, cue: 'Chest taps floor, full protraction at top' },
      { id: '0283', mode: 'reps', mastery: { sets: 3, reps: 12 }, cue: 'Elbows track close to ribs without flaring' },
      { id: '0279', mode: 'reps', mastery: { sets: 3, reps: 12 }, cue: 'Feet elevated, no lower-back sag' },
      { id: 'cal_ring_pushup', mode: 'reps', mastery: { sets: 3, reps: 10 }, cue: 'Full depth between rings, turn out at lockout' },
      { id: '3294', mode: 'reps', mastery: { sets: 3, reps: 8 }, cue: 'Straight assisting arm, controlled shift side to side' },
      { id: 'cal_pseudo_planche_pushup', mode: 'reps', mastery: { sets: 3, reps: 8 }, cue: 'Hold forward shoulder lean through bottom and top' }
    ]
  },
  {
    id: 'hspu',
    name: 'Handstand & HSPU',
    icon: 'bolt',
    category: 'Skill · Push',
    summary: 'Overhead pushing strength and vertical balance from pike push-ups to freestanding HSPU.',
    rungs: [
      { id: 'cal_pike_pushup', mode: 'reps', mastery: { sets: 3, reps: 10 }, cue: 'Shift forward into a tripod; push head through at top' },
      { id: 'cal_elevated_pike_pushup', mode: 'reps', mastery: { sets: 3, reps: 8 }, cue: 'Torso stacked vertically above hands' },
      { id: 'cal_wall_handstand', mode: 'time', mastery: { sets: 3, sec: 45 }, skill: true, cue: 'Chest-to-wall, ribs tucked, push tall through shoulders' },
      { id: 'cal_wall_hspu_neg', mode: 'reps', mastery: { sets: 3, reps: 5 }, cue: 'Controlled 4–5 second descent to mat' },
      { id: 'cal_wall_hspu', mode: 'reps', mastery: { sets: 3, reps: 6 }, cue: 'Strict press without kicking off the wall' },
      { id: '3302', mode: 'time', mastery: { sets: 3, sec: 30 }, skill: true, cue: 'Calm finger-pressure corrections, stacked straight line' },
      { id: '0471', mode: 'reps', mastery: { sets: 3, reps: 3 }, skill: true, cue: 'Full controlled freestanding press' }
    ]
  },
  {
    id: 'front_lever',
    name: 'Front Lever',
    icon: 'stretch',
    category: 'Skill · Pull',
    summary: 'Straight-arm horizontal pulling from inverted rows to full front lever holds and pulls.',
    rungs: [
      { id: '0499', mode: 'reps', mastery: { sets: 3, reps: 12 }, cue: 'Body rigid, chest pulls all the way to the bar' },
      { id: '3304', mode: 'reps', mastery: { sets: 3, reps: 5 }, skill: true, cue: 'Straight arms; slow controlled shoulder mobility' },
      { id: 'cal_tuck_fl', mode: 'time', mastery: { sets: 3, sec: 20 }, skill: true, cue: 'Locked elbows, back completely flat and horizontal' },
      { id: 'cal_tuck_fl_row', mode: 'reps', mastery: { sets: 3, reps: 8 }, cue: 'Keep hips horizontal while pulling to the bar' },
      { id: 'cal_adv_tuck_fl', mode: 'time', mastery: { sets: 3, sec: 15 }, skill: true, cue: 'Thighs perpendicular to torso, flat back, straight arms' },
      { id: 'cal_straddle_fl', mode: 'time', mastery: { sets: 3, sec: 12 }, skill: true, cue: 'Wide straddle, hips in line with shoulders' },
      { id: '3296', mode: 'time', mastery: { sets: 3, sec: 10 }, skill: true, cue: 'Full straight horizontal line, locked arms' },
      { id: '3295', mode: 'reps', mastery: { sets: 3, reps: 5 }, cue: 'Dynamic front lever pulls with zero arm bend' }
    ]
  },
  {
    id: 'planche',
    name: 'Planche',
    icon: 'flame',
    category: 'Skill · Push',
    summary: 'Straight-arm scapular protraction and forward lean toward full planche.',
    rungs: [
      { id: '3300', mode: 'time', mastery: { sets: 3, sec: 30 }, skill: true, cue: 'Locked elbows, hollow pelvis, strong protraction' },
      { id: 'cal_crow_stand', mode: 'time', mastery: { sets: 3, sec: 30 }, skill: true, cue: 'Calm balance through fingers, controlled entry' },
      { id: '3301', mode: 'time', mastery: { sets: 3, sec: 20 }, skill: true, cue: 'Straight-arm frog balance with active protraction' },
      { id: 'cal_tuck_planche', mode: 'time', mastery: { sets: 3, sec: 20 }, skill: true, cue: 'Arms completely straight, hips level with shoulders' },
      { id: 'cal_adv_tuck_planche', mode: 'time', mastery: { sets: 3, sec: 15 }, skill: true, cue: 'Flat back, knees pushed behind hips' },
      { id: '3298', mode: 'time', mastery: { sets: 3, sec: 10 }, skill: true, cue: 'Wide straddle, elbows locked, hips level' },
      { id: '3299', mode: 'time', mastery: { sets: 3, sec: 8 }, skill: true, cue: 'Full straight horizontal body line' },
      { id: '3327', mode: 'reps', mastery: { sets: 3, reps: 3 }, skill: true, cue: 'Controlled eccentric and press without losing body line' }
    ]
  },
  {
    id: 'lsit',
    name: 'L-Sit & V-Sit',
    icon: 'abs',
    category: 'Core · Skill',
    summary: 'Core compression and scapular depression from hollow holds to floor L-sit and V-sit.',
    rungs: [
      { id: 'cal_hollow_body', mode: 'time', mastery: { sets: 3, sec: 45 }, cue: 'Lower back glued to the floor, ribs down' },
      { id: 'cal_tuck_lsit', mode: 'time', mastery: { sets: 3, sec: 20 }, skill: true, cue: 'Shoulders pushed down hard, arms locked' },
      { id: 'cal_one_leg_lsit', mode: 'time', mastery: { sets: 3, sec: 20 }, skill: true, cue: 'Extended leg straight and horizontal, alternate sides' },
      { id: 'cal_pbar_lsit', mode: 'time', mastery: { sets: 3, sec: 20 }, skill: true, cue: 'Both legs locked straight, toes pointed' },
      { id: '3419', mode: 'time', mastery: { sets: 3, sec: 20 }, skill: true, cue: 'Clean floor L-sit with active shoulder depression' },
      { id: '3420', mode: 'time', mastery: { sets: 3, sec: 15 }, skill: true, cue: 'Hips pressed forward, legs elevated past horizontal' }
    ]
  },
  {
    id: 'muscleup',
    name: 'Muscle-up',
    icon: 'bolt',
    category: 'Skill · Pull/Push',
    summary: 'Explosive pulling, false grip and transition mechanics for strict bar & ring muscle-ups.',
    rungs: [
      { id: '0652', mode: 'reps', mastery: { sets: 3, reps: 10 }, cue: 'Build a rock-solid strict pull-up foundation first' },
      { id: 'cal_false_grip_hang', mode: 'time', mastery: { sets: 3, sec: 20 }, skill: true, cue: 'Wrists curled firmly over the rings or bar' },
      { id: 'cal_explosive_pullup', mode: 'reps', mastery: { sets: 3, reps: 5 }, skill: true, cue: 'Pull explosively toward lower sternum / upper abs' },
      { id: '2462', mode: 'reps', mastery: { sets: 3, reps: 10 }, cue: 'Deep straight-bar dips to own the top half' },
      { id: 'cal_negative_muscleup', mode: 'reps', mastery: { sets: 3, reps: 4 }, skill: true, cue: 'Slowest possible transition around the bar or rings' },
      { id: '0558', mode: 'reps', mastery: { sets: 3, reps: 5 }, skill: true, cue: 'Smooth rhythmic transition with straight-arm lockout' },
      { id: '0631', mode: 'reps', mastery: { sets: 3, reps: 5 }, skill: true, cue: 'Strict bar muscle-up with minimal swing' },
      { id: 'cal_ring_muscleup', mode: 'reps', mastery: { sets: 3, reps: 3 }, skill: true, cue: 'Strict false-grip ring transition into deep dip' }
    ]
  },
  {
    id: 'pistol',
    name: 'Pistol Squat',
    icon: 'legs',
    category: 'Legs',
    summary: 'Single-leg strength, ankle mobility and balance up to full pistol squats.',
    rungs: [
      { id: 'cal_bw_squat', mode: 'reps', mastery: { sets: 3, reps: 20 }, cue: 'Full depth, heels flat, upright chest' },
      { id: '2368', mode: 'reps', mastery: { sets: 3, reps: 12 }, cue: 'Controlled knee tracking, equal reps both sides' },
      { id: 'cal_bulgarian_split_squat', mode: 'reps', mastery: { sets: 3, reps: 10 }, cue: 'Deep descent, drive through front heel' },
      { id: 'cal_cossack_squat', mode: 'reps', mastery: { sets: 3, reps: 10 }, cue: 'Sink deep onto working heel, straight opposite leg' },
      { id: 'cal_assisted_pistol', mode: 'reps', mastery: { sets: 3, reps: 8 }, cue: 'Minimal arm assistance, full bottom control' },
      { id: 'cal_shrimp_squat', mode: 'reps', mastery: { sets: 3, reps: 8 }, cue: 'Rear knee kisses mat softly with no bounce' },
      { id: '1759', mode: 'reps', mastery: { sets: 3, reps: 5 }, cue: 'Full depth single-leg squat, heel flat, free leg straight' }
    ]
  }
]

// Index exercise id -> list of ladder positions (an exercise like pull-up can sit in Pull-up & Muscle-up).
const BY_EX = new Map()
SKILL_TREES.forEach(tree => {
  tree.rungs.forEach((rung, index) => {
    const list = BY_EX.get(rung.id) || []
    list.push({
      tree,
      rung,
      index,
      prev: index > 0 ? tree.rungs[index - 1] : null,
      next: index < tree.rungs.length - 1 ? tree.rungs[index + 1] : null
    })
    BY_EX.set(rung.id, list)
  })
})

/** All ladder positions this exercise appears in. */
export const laddersForExercise = exId => BY_EX.get(exId) || []

/** Primary ladder position for an exercise (the first tree it belongs to, or null). */
export const ladderForExercise = exId => (BY_EX.get(exId) || [])[0] || null

/** Human-readable mastery standard, e.g. "3 × 10 reps" or "3 × 0:20". */
export function masteryLabel(rung) {
  if (!rung?.mastery) return ''
  const { sets, reps, sec } = rung.mastery
  if (rung.mode === 'time' || sec != null) return `${sets} × ${fmtSec(sec)}`
  return `${sets} × ${reps}`
}

/** Does a single logged workout entry satisfy a rung's mastery standard? */
export function entryMeetsMastery(entry, rung) {
  if (!entry || !rung?.mastery) return false
  const done = (entry.sets || []).filter(s => s.done)
  if (done.length < rung.mastery.sets) return false
  if (rung.mode === 'time' || rung.mastery.sec != null) {
    // A hold marked as broken form never counts toward skill mastery.
    const clean = done.filter(s => (s.sec || 0) >= rung.mastery.sec && s.q !== 'broken')
    return clean.length >= rung.mastery.sets
  }
  const clean = done.filter(s => (s.r || 0) >= rung.mastery.reps && s.q !== 'broken')
  return clean.length >= rung.mastery.sets
}

/** Derive a user's progress on one rung straight from S.workouts. */
export function rungProgress(S, rung) {
  let sessions = 0
  let bestReps = 0
  let bestSec = 0
  let mastered = false
  ;(S?.workouts || []).forEach(w => {
    const en = (w.entries || []).find(e => e.id === rung.id)
    if (!en || !(en.sets || []).some(s => s.done)) return
    sessions++
    en.sets.forEach(s => {
      if (!s.done) return
      if (s.r > bestReps) bestReps = s.r
      if (s.sec > bestSec) bestSec = s.sec
    })
    if (entryMeetsMastery(en, rung)) mastered = true
  })
  const inPlan = (S?.routines || []).some(r => (r.ex || []).some(e => e.id === rung.id))
  return { sessions, bestReps, bestSec, mastered, inPlan }
}

/** Summary of a whole skill tree for the user. */
export function treeProgress(S, tree) {
  const rungs = tree.rungs.map((rung, index) => ({
    rung,
    index,
    ex: EXIDX[rung.id] || null,
    ...rungProgress(S, rung)
  }))
  let highestMastered = -1
  let currentIdx = 0
  rungs.forEach((r, i) => {
    if (r.mastered) highestMastered = i
  })
  // Current working rung: prefer an unmastered rung already in their routines, else the
  // rung immediately after their highest mastered rung (capped at the final rung).
  const activeInPlan = rungs.findIndex(r => r.inPlan && !r.mastered)
  if (activeInPlan >= 0) currentIdx = activeInPlan
  else currentIdx = Math.min(rungs.length - 1, highestMastered + 1)

  const masteredCount = rungs.filter(r => r.mastered).length
  const pct = rungs.length ? Math.round((masteredCount / rungs.length) * 100) : 0
  return {
    tree,
    rungs,
    masteredCount,
    total: rungs.length,
    pct,
    highestMastered,
    currentIdx,
    current: rungs[currentIdx]
  }
}

/** Conservative starter routine config when adding or levelling up into a rung. */
export function starterConfigForRung(rung) {
  const sets = rung.mastery?.sets || 3
  const base = { sets, weight: 0 }
  if (rung.skill) base.skill = true
  if (rung.mode === 'time' || rung.mastery?.sec != null) {
    const startSec = Math.max(5, Math.round((rung.mastery.sec * 0.5) / 5) * 5)
    return { ...base, mode: 'time', sec: startSec, prog: rung.skill ? 'off' : 'time' }
  }
  const startReps = Math.max(3, Math.round(rung.mastery.reps * 0.5))
  return { ...base, mode: 'reps', reps: startReps }
}

/**
 * After finishing a workout `w`, find every exercise that met its mastery standard and has
 * a next progression rung available (excluding rungs already mastered previously).
 */
export function masteryAlertsForWorkout(S, w) {
  const alerts = []
  const seen = new Set()
  const priorS = { ...S, workouts: (S.workouts || []).filter(x => x.id !== w.id) }
  ;(w?.entries || []).forEach(en => {
    const positions = laddersForExercise(en.id)
    for (const pos of positions) {
      if (!pos.next) continue
      const key = pos.tree.id + ':' + pos.rung.id
      if (seen.has(key)) continue
      if (!entryMeetsMastery(en, pos.rung)) continue
      // Only celebrate if this rung wasn't already mastered before today, OR if the next rung
      // is not yet in any routine and not yet mastered.
      const nextProg = rungProgress(priorS, pos.next)
      if (nextProg.mastered || nextProg.inPlan) continue
      seen.add(key)
      const routineIds = (S.routines || [])
        .filter(r => (r.ex || []).some(e => e.id === en.id))
        .map(r => r.id)
      alerts.push({
        tree: pos.tree,
        current: pos.rung,
        next: pos.next,
        routineIds
      })
    }
  })
  return alerts
}

/**
 * Swap one progression rung for another across all routines that contain `fromId`
 * (or a specific routine when `routineId` is given). Pure draft mutator for store.update().
 */
export function swapRungInRoutines(s, fromId, toRung, routineId = null) {
  let count = 0
  const fresh = starterConfigForRung(toRung)
  ;(s.routines || []).forEach(r => {
    if (routineId && r.id !== routineId) return
    ;(r.ex || []).forEach((e, i) => {
      if (e.id !== fromId) return
      const next = { id: toRung.id, ...fresh }
      if (e.sg) next.sg = e.sg
      r.ex[i] = next
      count++
    })
  })
  return count
}
