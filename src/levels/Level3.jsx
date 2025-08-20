// Replace the entire Level3.jsx file with this code
import React, { useMemo, useState } from 'react'
import ProcedureOrder from '../components/ProcedureOrder.jsx'
import confetti from 'canvas-confetti'

export default function Level3({ onComplete, onExit }) {
  const [showAnswers, setShowAnswers] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [userSteps, setUserSteps] = useState([])

  const correct = [
    'Turn OFF power at the source',
    'Strip insulation from wire ends',
    'Route cables and secure with clips/clamps',
    'Connect Live/Neutral/Earth to terminals',
    'Tighten screws / crimp connectors',
    'Insulate joints (tape/heat-shrink)',
    'Verify continuity using multimeter',
    'Restore power and test'
  ]

  const shuffled = useMemo(() => [...correct].sort(() => Math.random() - 0.5), [])

  const handleCheckOrder = () => {
    const correctFlag = correct.join('|') === userSteps.join('|')
    setIsCorrect(correctFlag)
    setShowAnswers(true)

    if (correctFlag) {
      // Add confetti for Level 3 completion
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
      })
      onComplete(80, true) // award XP only if order is correct
    }
  }

  const handleDone = () => {
    setShowAnswers(false)
    if (onExit) onExit() // send back to map
  }

  return (
    <div className="level-wrap" style={{ padding: '20px', maxWidth: '700px', margin: '0 auto' }}>
      <h2 style={{ color: 'var(--accent)', textAlign: 'center', marginBottom: '20px' }}>
        ⚡ Level 3: Procedure Master
      </h2>

      {!showAnswers && (
        <>
          <p className="badge" style={{
            background: 'var(--panel)',
            color: 'var(--muted)',
            padding: '10px 15px',
            borderRadius: '8px',
            textAlign: 'center',
            marginBottom: '15px',
            fontWeight: '500'
          }}>
            Arrange the full safe wiring procedure in the correct order.
          </p>

          <ProcedureOrder
            steps={shuffled}
            correct={correct}
            onSolved={(steps) => setUserSteps(steps)}
          />

          <button
            className="btn"
            style={{
              marginTop: '15px',
              padding: '10px 20px',
              background: 'var(--accent)',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              transition: '0.2s',
            }}
            onClick={handleCheckOrder}
            onMouseOver={e => e.currentTarget.style.opacity = 0.8}
            onMouseOut={e => e.currentTarget.style.opacity = 1}
          >
            Check Order
          </button>
        </>
      )}

      {showAnswers && (
        <div style={{
          background: 'var(--panel)',
          padding: '20px',
          borderRadius: '12px',
          boxShadow: '0 8px 16px rgba(0,0,0,0.3)',
          textAlign: 'center',
          marginTop: '20px',
        }}>
          {isCorrect ? (
            <div className="badge" style={{
              color: 'var(--ok)',
              fontWeight: '600',
              fontSize: '16px',
              marginBottom: '15px'
            }}>
              🎉 Congratulations! You arranged it correctly! +80 XP
            </div>
          ) : (
            <div className="badge" style={{
              color: 'var(--warn)',
              fontWeight: '600',
              fontSize: '16px',
              marginBottom: '15px'
            }}>
              ⚠️ The order is not correct. Review the correct procedure:
            </div>
          )}

          <ol style={{
            textAlign: 'left',
            padding: '0 20px',
            marginBottom: '20px',
            color: 'var(--muted)',
            lineHeight: '1.6'
          }}>
            {correct.map((step, i) => <li key={i}>{step}</li>)}
          </ol>

          <button
            className="btn"
            style={{
              padding: '10px 25px',
              background: 'var(--accent)',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              transition: '0.2s',
            }}
            onClick={handleDone}
            onMouseOver={e => e.currentTarget.style.opacity = 0.8}
            onMouseOut={e => e.currentTarget.style.opacity = 1}
          >
            Done
          </button>
        </div>
      )}
    </div>
  )
}