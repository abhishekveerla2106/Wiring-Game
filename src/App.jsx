import React, { useEffect, useState } from 'react'
import XPBar from './components/XPBar.jsx'
import ConfettiPop from './components/ConfettiPop.jsx'
import LevelMap from './components/LevelMap.jsx'
import UsernameModal from './components/UsernameModal.jsx'
import Level1 from './levels/Level1.jsx'
import Level2 from './levels/Level2.jsx'
import Level3 from './levels/Level3.jsx'
import { 
  saveUsername, loadUsername, 
  saveProgress, loadProgress,
  saveXP, loadXP 
} from "./utils/storage";

const UNLOCKS = { 1: 0, 2: 50, 3: 120 }

export default function App() {
  const [username, setUsername] = useState(loadUsername())
  const [xp, setXp] = useState(loadXP())
  const [progress, setProgress] = useState(loadProgress())
  const [current, setCurrent] = useState(null)
  const [showName, setShowName] = useState(false)
  const [confetti, setConfetti] = useState(false)

  useEffect(() => saveUsername(username), [username])
  useEffect(() => saveXP(xp), [xp])
  useEffect(() => saveProgress(progress), [progress])

  const needName = () => setShowName(true)

  const startLevel = (n) => {
    if (!username) return setShowName(true)
    if (xp < UNLOCKS[n]) return
    setCurrent(n)
  }

  const completeLevel = (n, awardXp) => {
    setXp(prev => {
      const newXp = prev + awardXp
      if (newXp >= 200 && prev < 200) {
        setConfetti(true)
        setTimeout(() => setConfetti(false), 5000)
        alert('🎉 Congratulations! You now know the fundamentals and are ready to do wiring!')
      }
      return newXp
    })
    setProgress(p => ({ ...p, [n]: true }))
    setCurrent(null)
  }

  const handleSaveName = (newName) => {
    if (newName !== username) {
      setXp(0)
      setProgress({})
      setCurrent(null)
    }
    setUsername(newName)
    setShowName(false)
  }

  const nextGoal = current ? null : (
    !progress[2] ? UNLOCKS[2] : (!progress[3] ? UNLOCKS[3] : null)
  )

  return (
    <div className="app">
      {confetti && <ConfettiPop />}

      <div className="hud">
        <button className="btn" onClick={() => setCurrent(null)}>🏠 Map</button>
        <XPBar xp={xp} nextGoal={nextGoal || undefined} />
        <span style={{ flex: 1 }} />
        <span className="badge">{username ? `Player: ${username}` : 'No player'}</span>
        <button className="btn" onClick={() => setShowName(true)}>
          {username ? 'Change Name' : 'Set Name'}
        </button>
      </div>

      <div className="center">
        <div className="card">
          {!current && (
            <LevelMap
              xp={xp}
              progress={progress}
              username={username}
              onPickLevel={startLevel}
              onAskName={needName}
            />
          )}

          {current === 1 && (
            <Level1 
              onComplete={(award, actuallyCompleted = true) => {
                if (actuallyCompleted) completeLevel(1, award)
              }} 
            />
          )}
          {current === 2 && (
            <Level2 
              onComplete={(award, actuallyCompleted = true) => {
                if (actuallyCompleted) completeLevel(2, award)
              }} 
            />
          )}
          {current === 3 && (
  <Level3 
    onComplete={(award, actuallyCompleted = true) => {
      if (actuallyCompleted) completeLevel(3, award)
    }}
    onExit={() => setCurrent(null)} // go back to map when done
  />
)}
        </div>
      </div>

      {showName && (
        <UsernameModal
          initial={username}
          onSave={handleSaveName}
          onClose={() => setShowName(false)}
        />
      )}
    </div>
  )
}
