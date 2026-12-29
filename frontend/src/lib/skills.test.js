import { describe, it, expect } from 'vitest'
import { EXDB, EXIDX, CALISTHENICS_EX, gearOf, isCalisthenics, matchesEquipment, isDefaultTimed, equipmentOf } from './exercises.js'
import { musclesOf } from './muscles.js'
import { defaultConfig, setLabel, exLine } from './history.js'
import {
  SKILL_TREES, ladderForExercise, laddersForExercise, masteryLabel,
  entryMeetsMastery, rungProgress, treeProgress, starterConfigForRung,
  masteryAlertsForWorkout, swapRungInRoutines
} from './skills.js'
import { STARTER_PLANS } from './starter.js'
import { readSession, nextPrescription, policyFor } from './progression.js'

describe('calisthenics exercise pack & equipment filters', () => {
  it('merges every calisthenics exercise into EXDB/EXIDX with valid body-map muscles', () => {
    expect(CALISTHENICS_EX.length).toBeGreaterThanOrEqual(40)
    for (const ex of CALISTHENICS_EX) {
      expect(EXIDX[ex.id]).toBe(ex)
      expect(EXDB.some(e => e.id === ex.id)).toBe(true)
      expect(isCalisthenics(ex)).toBe(true)
      expect(Object.keys(musclesOf(ex)).length).toBeGreaterThan(0)
      expect(ex.st.length).toBeGreaterThan(0)
    }
  })

  it('defaults isometric calisthenics holds to time mode with sensible durations', () => {
    expect(isDefaultTimed('cal_tuck_fl')).toBe(true)
    expect(isDefaultTimed('cal_hollow_body')).toBe(true)
    expect(isDefaultTimed('3296')).toBe(true)      // upstream front lever
    expect(isDefaultTimed('3419')).toBe(true)      // upstream floor l-sit
    expect(isDefaultTimed('0652')).toBe(false)     // pull-up is reps
    expect(defaultConfig('cal_tuck_fl')).toEqual({ sets: 3, sec: 20, weight: 0, mode: 'time' })
    expect(defaultConfig('cal_dead_hang')).toEqual({ sets: 3, sec: 45, weight: 0, mode: 'time' })
  })

  it('matches both curated pack and upstream exercises by calisthenics gear', () => {
    expect(matchesEquipment(EXIDX['cal_ring_row'], 'gymnastic rings')).toBe(true)
    expect(matchesEquipment(EXIDX['0677'], 'gymnastic rings')).toBe(true)       // upstream ring dips
    expect(matchesEquipment(EXIDX['0652'], 'pull-up bar')).toBe(true)           // upstream pull-up
    expect(gearOf(EXIDX['cal_tuck_planche'])).toContain('parallettes')
    const opts = equipmentOf(EXDB.filter(isCalisthenics), { calisthenicsOnly: true })
    expect(opts).toContain('pull-up bar')
    expect(opts).toContain('gymnastic rings')
    expect(opts).toContain('parallettes')
    expect(opts).toContain('dip bars')
  })
})

describe('skill trees & progression ladders', () => {
  it('references only real exercises in every rung and every starter plan', () => {
    expect(SKILL_TREES.length).toBe(9)
    for (const tree of SKILL_TREES) {
      expect(tree.rungs.length).toBeGreaterThanOrEqual(5)
      for (const rung of tree.rungs) {
        expect(EXIDX[rung.id], `missing ${rung.id} in ${tree.id}`).toBeTruthy()
        expect(masteryLabel(rung).length).toBeGreaterThan(0)
      }
    }
    for (const plan of STARTER_PLANS) {
      const built = plan.build()
      expect(built.routines.length).toBeGreaterThanOrEqual(2)
      for (const r of built.routines) {
        for (const e of r.ex) expect(EXIDX[e.id], `missing ${e.id} in starter ${plan.id}`).toBeTruthy()
      }
    }
  })

  it('evaluates rep and timed mastery cleanly and rejects broken-form holds', () => {
    const flTree = SKILL_TREES.find(t => t.id === 'front_lever')
    const tuckFl = flTree.rungs.find(r => r.id === 'cal_tuck_fl')
    expect(entryMeetsMastery({
      id: 'cal_tuck_fl',
      sets: [
        { sec: 20, w: 0, done: true, q: 'clean' },
        { sec: 20, w: 0, done: true, q: 'clean' },
        { sec: 22, w: 0, done: true, q: 'shaky' }
      ]
    }, tuckFl)).toBe(true)

    expect(entryMeetsMastery({
      id: 'cal_tuck_fl',
      sets: [
        { sec: 20, w: 0, done: true, q: 'clean' },
        { sec: 20, w: 0, done: true, q: 'clean' },
        { sec: 20, w: 0, done: true, q: 'broken' }
      ]
    }, tuckFl)).toBe(false)
  })

  it('detects mastery alerts on workout finish and swaps rungs in routines', () => {
    const pullTree = SKILL_TREES.find(t => t.id === 'pullup')
    const negPull = pullTree.rungs.find(r => r.id === 'cal_negative_pullup')
    expect(laddersForExercise('0652').length).toBeGreaterThanOrEqual(2)   // Pull-up & Muscle-up
    const workout = {
      id: 'w1', d: '2026-12-20',
      entries: [{
        id: 'cal_negative_pullup',
        target: { sets: 3, reps: 6, mode: 'reps' },
        sets: [{ w: 0, r: 6, done: true }, { w: 0, r: 6, done: true }, { w: 0, r: 6, done: true }]
      }]
    }
    const S = {
      routines: [{ id: 'r1', name: 'Pull', ex: [{ id: 'cal_negative_pullup', sets: 3, reps: 6, mode: 'reps', sg: 'a' }] }],
      workouts: [workout]
    }
    expect(rungProgress(S, negPull).mastered).toBe(true)
    const prog = treeProgress(S, pullTree)
    expect(prog.masteredCount).toBe(1)

    const alerts = masteryAlertsForWorkout(S, workout)
    expect(alerts).toHaveLength(1)
    expect(alerts[0].next.id).toBe('0652')   // strict pull-up

    const draft = JSON.parse(JSON.stringify(S))
    const swapped = swapRungInRoutines(draft, 'cal_negative_pullup', alerts[0].next)
    expect(swapped).toBe(1)
    expect(draft.routines[0].ex[0].id).toBe('0652')
    expect(draft.routines[0].ex[0].sg).toBe('a')   // superset link preserved
  })
})

describe('isometric effort, hold quality & skill work mode', () => {
  it('formats timed sets with RPE/RIR and hold quality, and marks skill exercises in exLine', () => {
    expect(setLabel('cal_tuck_fl', { sec: 20, w: 0, rpe: 8, q: 'clean' }, { mode: 'time' })).toBe('0:20 (RPE 8) [clean]')
    expect(setLabel('cal_tuck_fl', { sec: 15, w: 0, q: 'broken' }, { mode: 'time' })).toBe('0:15 [form break]')
    expect(exLine({ id: 'cal_wall_handstand', sets: 3, mode: 'time', sec: 30, skill: true }, 'kg')).toBe('3 × 0:30 · Skill')
  })

  it('keeps skill-work exercises off automatic load progression unless explicitly overridden', () => {
    expect(policyFor({ id: 'cal_wall_handstand', mode: 'time', skill: true }, { prog: 'time' }, 'time')).toBe('off')
    expect(policyFor({ id: 'cal_explosive_pullup', mode: 'reps', skill: true }, { prog: 'linear' }, 'reps')).toBe('off')
    expect(policyFor({ id: 'cal_wall_handstand', mode: 'time', skill: true, prog: 'time' }, null, 'time')).toBe('time')
  })

  it('gates timed progression on clean form and surfaces level-up hints at mastery', () => {
    const broken = readSession(
      { id: 'cal_tuck_fl', target: { sets: 3, sec: 20, mode: 'time' }, sets: [{ sec: 20, done: true, q: 'clean' }, { sec: 20, done: true, q: 'clean' }, { sec: 20, done: true, q: 'broken' }] }
    )
    expect(broken.ok).toBe(false)
    expect(broken.formBroken).toBe(true)

    const lad = ladderForExercise('cal_tuck_fl')
    const masteredState = {
      unit: 'kg',
      workouts: [{
        d: '2026-12-20',
        entries: [{
          id: 'cal_tuck_fl',
          target: { sets: 3, sec: 20, mode: 'time' },
          sets: [{ sec: 20, done: true, q: 'clean' }, { sec: 20, done: true, q: 'clean' }, { sec: 20, done: true, q: 'clean' }]
        }]
      }]
    }
    const p = nextPrescription(masteredState, { id: 'cal_tuck_fl', sets: 3, sec: 20, mode: 'time', prog: 'time' }, null)
    expect(p.levelUp?.next?.id).toBe(lad.next.id)
    expect(starterConfigForRung(lad.next).mode).toBe('reps')
  })
})
