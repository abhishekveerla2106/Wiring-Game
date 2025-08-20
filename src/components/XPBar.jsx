import React from 'react'

export default function XPBar({ xp, nextGoal }) {
  const cap = Math.max(xp, nextGoal || 150)
  const pct = Math.min(100, Math.round((xp / cap) * 100))
  return (
    <div>
      <div className="xp"><div className="xp-fill" style={{ width: pct + '%' }} /></div>
      <div className="xp-label">{xp} XP {nextGoal ? `(next unlock at ${nextGoal})` : ''}</div>
    </div>
  )
}

