// Starter training plans — calisthenics-first templates alongside the classic gym PPL.
// `starterRoutines()` is kept unchanged for the demo build (demoSeed.js seeds history on top
// of those exact ids). New users pick from `STARTER_PLANS` via the starter-plan sheet.
import { uid } from './format.js'

const PPL_SPEC = [
  ['Push Day', 'barbell', [['0025', 4, 8], ['0047', 3, 10], ['0426', 3, 10], ['0334', 3, 12], ['0241', 3, 12], ['0251', 3, 10]]],
  ['Pull Day', 'pullup', [['2330', 4, 10], ['0027', 4, 8], ['1323', 3, 10], ['0031', 3, 10], ['0313', 3, 12]]],
  ['Leg Day', 'legs', [['0043', 4, 8], ['0085', 3, 10], ['0739', 3, 12], ['0585', 3, 12], ['0586', 3, 12], ['0605', 4, 15]]]
]

// Fresh routine objects (new ids) — [push, pull, legs]. Used by demoSeed.js.
export const starterRoutines = () =>
  PPL_SPEC.map(([name, emoji, list]) => ({ id: uid(), name, emoji, ex: list.map(([id, sets, reps]) => ({ id, sets, reps, weight: 0 })) }))

export const STARTER_PLANS = [
  {
    id: 'calisthenics_foundations',
    name: 'Calisthenics Foundations',
    subtitle: '3 days · Full body · Bar, dips & floor',
    badge: 'Recommended',
    icon: 'pullup',
    toast: 'Calisthenics Foundations loaded — Mon · Wed · Fri',
    build() {
      const fbA = {
        id: uid(), name: 'Full Body A (Pull & Push)', emoji: 'pullup', prog: 'linear',
        ex: [
          { id: 'cal_dead_hang', sets: 3, mode: 'time', sec: 30, weight: 0, prog: 'time' },
          { id: '0652', sets: 3, mode: 'reps', reps: 6, weight: 0 },
          { id: '0251', sets: 3, mode: 'reps', reps: 8, weight: 0 },
          { id: '0499', sets: 3, mode: 'reps', reps: 10, weight: 0 },
          { id: '0662', sets: 3, mode: 'reps', reps: 12, weight: 0 },
          { id: 'cal_bulgarian_split_squat', sets: 3, mode: 'reps', reps: 10, weight: 0 },
          { id: 'cal_hollow_body', sets: 3, mode: 'time', sec: 30, weight: 0, prog: 'time' }
        ]
      }
      const fbB = {
        id: uid(), name: 'Full Body B (Skills & Strength)', emoji: 'stretch', prog: 'linear',
        ex: [
          { id: 'cal_wall_handstand', sets: 3, mode: 'time', sec: 25, weight: 0, skill: true },
          { id: 'cal_tuck_lsit', sets: 3, mode: 'time', sec: 12, weight: 0, skill: true },
          { id: '1326', sets: 3, mode: 'reps', reps: 6, weight: 0 },
          { id: 'cal_pike_pushup', sets: 3, mode: 'reps', reps: 8, weight: 0 },
          { id: 'cal_nordic_curl', sets: 3, mode: 'reps', reps: 6, weight: 0 },
          { id: 'cal_cossack_squat', sets: 3, mode: 'reps', reps: 8, weight: 0 },
          { id: 'cal_arch_body', sets: 3, mode: 'time', sec: 30, weight: 0, prog: 'time' }
        ]
      }
      return { routines: [fbA, fbB], week: { 1: fbA.id, 3: fbB.id, 5: fbA.id } }
    }
  },
  {
    id: 'calisthenics_upper_lower',
    name: 'Calisthenics Upper / Lower + Skills',
    subtitle: '4 days · Rings, bar, handstand & levers',
    icon: 'bolt',
    toast: 'Calisthenics Upper/Lower loaded — Mon · Tue · Thu · Fri',
    build() {
      const upperA = {
        id: uid(), name: 'Upper A (Strength)', emoji: 'pullup', prog: 'linear',
        ex: [
          { id: 'cal_wall_handstand', sets: 3, mode: 'time', sec: 30, weight: 0, skill: true },
          { id: '0652', sets: 4, mode: 'reps', reps: 6, weight: 0 },
          { id: '0677', sets: 4, mode: 'reps', reps: 6, weight: 0 },
          { id: 'cal_ring_row', sets: 3, mode: 'reps', reps: 10, weight: 0 },
          { id: 'cal_pseudo_planche_pushup', sets: 3, mode: 'reps', reps: 6, weight: 0 },
          { id: 'cal_ring_facepull', sets: 3, mode: 'reps', reps: 12, weight: 0 }
        ]
      }
      const lowerA = {
        id: uid(), name: 'Lower & Core A', emoji: 'legs', prog: 'linear',
        ex: [
          { id: 'cal_assisted_pistol', sets: 3, mode: 'reps', reps: 6, weight: 0 },
          { id: 'cal_nordic_curl', sets: 3, mode: 'reps', reps: 6, weight: 0 },
          { id: 'cal_cossack_squat', sets: 3, mode: 'reps', reps: 8, weight: 0 },
          { id: 'cal_tuck_lsit', sets: 4, mode: 'time', sec: 15, weight: 0, skill: true },
          { id: 'cal_hollow_body', sets: 3, mode: 'time', sec: 35, weight: 0, prog: 'time' }
        ]
      }
      const upperB = {
        id: uid(), name: 'Upper B (Levers & Rings)', emoji: 'flame', prog: 'linear',
        ex: [
          { id: 'cal_tuck_fl', sets: 4, mode: 'time', sec: 12, weight: 0, skill: true },
          { id: '3300', sets: 4, mode: 'time', sec: 20, weight: 0, skill: true },
          { id: 'cal_chest_to_bar', sets: 3, mode: 'reps', reps: 5, weight: 0 },
          { id: 'cal_elevated_pike_pushup', sets: 3, mode: 'reps', reps: 6, weight: 0 },
          { id: 'cal_ring_pushup', sets: 3, mode: 'reps', reps: 10, weight: 0 },
          { id: '3304', sets: 3, mode: 'reps', reps: 4, weight: 0, skill: true }
        ]
      }
      const lowerB = {
        id: uid(), name: 'Lower & Core B', emoji: 'abs', prog: 'linear',
        ex: [
          { id: 'cal_bulgarian_split_squat', sets: 4, mode: 'reps', reps: 10, weight: 0 },
          { id: 'cal_shrimp_squat', sets: 3, mode: 'reps', reps: 6, weight: 0 },
          { id: '0472', sets: 3, mode: 'reps', reps: 8, weight: 0 },
          { id: 'cal_tuck_dragon_flag', sets: 3, mode: 'reps', reps: 6, weight: 0 },
          { id: 'cal_arch_body', sets: 3, mode: 'time', sec: 35, weight: 0, prog: 'time' }
        ]
      }
      return {
        routines: [upperA, lowerA, upperB, lowerB],
        week: { 1: upperA.id, 2: lowerA.id, 4: upperB.id, 5: lowerB.id }
      }
    }
  },
  {
    id: 'gym_ppl',
    name: 'Classic Gym Push / Pull / Legs',
    subtitle: '3 days · Barbells, dumbbells & machines',
    icon: 'barbell',
    toast: 'Starter plan loaded — Mon Push · Wed Pull · Fri Legs',
    build() {
      const [push, pull, legs] = starterRoutines()
      return { routines: [push, pull, legs], week: { 1: push.id, 3: pull.id, 5: legs.id } }
    }
  }
]
