import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store/useStore.js'
import { useUI } from '../store/useUI.js'
import { EXIDX } from '../lib/exercises.js'
import { SKILL_TREES, treeProgress, masteryLabel, starterConfigForRung, swapRungInRoutines } from '../lib/skills.js'
import { fmtSec } from '../lib/history.js'
import { t } from '../lib/i18n.js'
import { exerciseDetailSheet, addToRoutineSheet } from '../sheets.jsx'
import Icon from '../components/Icon.jsx'
import { Button } from '../components/ui.jsx'

export default function Skills() {
  const nav = useNavigate()
  const S = useStore(s => s.S)
  const update = useStore(s => s.update)
  const toast = useUI(s => s.toast)
  const [openId, setOpenId] = useState(SKILL_TREES[0].id)

  const summaries = SKILL_TREES.map(tree => treeProgress(S, tree))
  const totalMastered = summaries.reduce((n, x) => n + x.masteredCount, 0)
  const totalRungs = summaries.reduce((n, x) => n + x.total, 0)

  const levelUpInPlan = (fromRung, toRung) => {
    let swapped = 0
    update(s => { swapped = swapRungInRoutines(s, fromRung.id, toRung) })
    const toEx = EXIDX[toRung.id]
    if (swapped > 0) {
      toast(t('Levelled up to {0} in {1}', toEx?.n || toRung.id, swapped === 1 ? t('1 routine') : t('{0} routines', swapped)))
    } else if (toEx) {
      addToRoutineSheet(toEx, starterConfigForRung(toRung))
    }
  }

  return <div className="narrow">
    <div className="hdr">
      <button className="iconbtn" onClick={() => nav(-1)} aria-label={t('Back')}><Icon name="chevronLeft" /></button>
      <div style={{ flex: 1, marginLeft: 10 }}>
        <h1>{t('Skill Trees')}</h1>
        <div className="sub">{t('{0} of {1} progressions mastered', totalMastered, totalRungs)}</div>
      </div>
    </div>

    <div className="muted small" style={{ marginBottom: 14, lineHeight: 1.5 }}>
      {t('Hit the mastery standard cleanly in a workout to unlock the next progression. Progress is derived straight from your workout log.')}
    </div>

    {summaries.map(({ tree, rungs, masteredCount, total, pct, current }) => {
      const expanded = openId === tree.id
      const curEx = current?.ex
      return <div key={tree.id} className="card" style={{ padding: '14px 15px' }}>
        <div className="row between" style={{ cursor: 'pointer', gap: 10 }} onClick={() => setOpenId(expanded ? null : tree.id)}>
          <span className="lrow-i" style={{ background: masteredCount > 0 ? 'var(--acc)' : 'var(--surface-3)' }}>
            <Icon name={tree.icon} />
          </span>
          <div className="grow" style={{ minWidth: 0 }}>
            <div className="row between" style={{ gap: 8 }}>
              <span style={{ fontWeight: 600, fontSize: 16 }}>{t(tree.name)}</span>
              <span className="small muted">{masteredCount}/{total}</span>
            </div>
            <div className="small dim" style={{ marginTop: 2 }}>
              {t(tree.category)}{curEx ? ' · ' + t('Focus:') + ' ' : ''}{curEx && <span className="capitalize">{curEx.n}</span>}
            </div>
            <div className="skill-bar" style={{ marginTop: 7 }}>
              <i style={{ width: pct + '%' }} />
            </div>
          </div>
          <Icon name={expanded ? 'chevronUp' : 'chevronDown'} className="chev" />
        </div>

        {expanded && <div style={{ marginTop: 14 }}>
          <div className="small muted" style={{ marginBottom: 12, lineHeight: 1.45 }}>{t(tree.summary)}</div>
          <div className="skill-ladder">
            {rungs.map((r, i) => {
              const ex = r.ex
              if (!ex) return null
              const isCur = i === current?.index
              const prev = i > 0 ? rungs[i - 1] : null
              const canUpgradeFromPrev = prev && prev.mastered && prev.inPlan && !r.inPlan && !r.mastered
              const bestTxt = r.rung.mode === 'time'
                ? (r.bestSec > 0 ? t('Best: {0}', fmtSec(r.bestSec)) : null)
                : (r.bestReps > 0 ? t('Best: {0} reps', r.bestReps) : null)
              return <div key={r.rung.id} className={'skill-rung' + (r.mastered ? ' mastered' : isCur ? ' current' : '')}>
                <div className="skill-dot">
                  {r.mastered ? <Icon name="check" style={{ fontSize: 12 }} /> : <span>{i + 1}</span>}
                </div>
                <div className="grow" style={{ minWidth: 0, cursor: 'pointer' }} onClick={() => exerciseDetailSheet(ex)}>
                  <div className="row" style={{ gap: 6, flexWrap: 'wrap' }}>
                    <span className="tt capitalize" style={{ fontWeight: isCur ? 600 : 500 }}>{ex.n}</span>
                    {r.rung.skill && <span className="tag" style={{ fontSize: 10 }}>{t('Skill')}</span>}
                    {r.inPlan && <span className="tag acc" style={{ fontSize: 10 }}>{t('In plan')}</span>}
                  </div>
                  <div className="small dim" style={{ marginTop: 2 }}>
                    {t('Mastery: {0}', masteryLabel(r.rung))}
                    {bestTxt ? ' · ' + bestTxt : ''}
                  </div>
                  <div className="small muted" style={{ marginTop: 2, lineHeight: 1.35 }}>{r.rung.cue}</div>
                  {canUpgradeFromPrev && <div style={{ marginTop: 8 }}>
                    <Button size="sm" variant="primary" icon="arrowUp" onClick={ev => { ev.stopPropagation(); levelUpInPlan(prev.rung, r.rung) }}>
                      {t('Level up in plan')}
                    </Button>
                  </div>}
                </div>
                <Button size="sm" variant="tinted" icon="plus" onClick={() => addToRoutineSheet(ex, starterConfigForRung(r.rung))}>
                  {t('Plan')}
                </Button>
              </div>
            })}
          </div>
        </div>}
      </div>
    })}
    <div style={{ height: 24 }} />
  </div>
}
