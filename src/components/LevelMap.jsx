import React from 'react'

const requires = {
  1: 0,
  2: 50,
  3: 120
}

export default function LevelMap({ xp, progress, username, onPickLevel, onAskName }) {
  const tiles = [
    { id: 1, title: 'Level 1 — Match the Wires', emoji: '🔌', desc: 'Drag colored wires to their correct types.' },
    { id: 2, title: 'Level 2 — Tools & Quiz', emoji: '🛠️', desc: 'Learn clipping, clamping, stripping, then quiz.' },
    { id: 3, title: 'Level 3 — Procedure Master', emoji: '⚡', desc: 'Order steps + finish a full wiring task.' },
  ]

  const canPlay = (id) => xp >= requires[id]

  return (
    <div className="map">
      <div className="map-header">
        <div>
          <h2 style={{margin:'0 0 8px'}}>Choose a Level</h2>
          <div className="badge">Map is visible even before name. Click a level to start.</div>
        </div>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <span className="badge">{username ? `Player: ${username}` : 'No player set'}</span>
          <button className="btn" onClick={onAskName}>{username ? 'Change Name' : 'Set Name'}</button>
        </div>
      </div>

      <div className="level-grid">
        {tiles.map(t => {
          const locked = !canPlay(t.id)
          const done = !!progress[t.id]
          return (
            <div key={t.id} className={`level-tile ${locked ? 'locked':''}`}>
              <div>
                <div className="level-title">{t.emoji} {t.title}</div>
                <div style={{color:'var(--muted)',marginTop:6}}>{t.desc}</div>
              </div>
              <div className="tile-actions">
                <div className="badge">{locked ? `Unlock at ${requires[t.id]} XP` : (done ? '✓ Completed' : 'Ready')}</div>
                <button
                  className="btn"
                  disabled={locked}
                  onClick={() => onPickLevel(t.id)}
                  title={locked ? 'Earn more XP to unlock' : 'Start'}
                >
                  {locked ? 'Locked' : (done ? 'Replay' : 'Play')}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
