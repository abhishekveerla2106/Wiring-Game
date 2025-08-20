import React, { useState } from 'react'
import confetti from 'canvas-confetti'

const tools = [
  { name:'Wire Stripper', info:'Removes insulation without damaging the conductor.' },
  { name:'Cable Cutter', info:'Cuts cable cleanly; better than general-purpose pliers.' },
  { name:'Crimping Tool', info:'Crimps terminals/lugs onto stripped wire for solid joints.' },
  { name:'Clamping Tool', info:'Fastens clamps to secure cables along a surface.' },
  { name:'Cable Clips', info:'Nail-in clips that hold small cables neatly along walls.' },
  { name:'Screwdriver', info:'Tightens terminal screws; use correct tip (flat or Phillips).' },
  { name:'Insulation Tape', info:'Insulates joints and adds mechanical protection.' },
  { name:'Multimeter', info:'Checks voltage, continuity, and polarity as a safety step.' },
]

function makeQuiz(questions=5) {
  const pool = [...tools]
  const picked = []
  while (picked.length < questions && pool.length) {
    const idx = Math.floor(Math.random()*pool.length)
    picked.push(pool.splice(idx,1)[0])
  }
  return picked.map(q => {
    const wrongs = tools.filter(t => t.name !== q.name).sort(()=>Math.random()-0.5).slice(0,3)
    const options = [...wrongs.map(w => w.name), q.name].sort(()=>Math.random()-0.5)
    return { prompt: q.info, answer: q.name, options }
  })
}

export default function Level2({ onComplete }) {
  const [view, setView] = useState('learn') // 'learn' | 'quiz'
  const [quiz] = useState(() => makeQuiz(5))
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const [showAnswer, setShowAnswer] = useState(false)
  const [selectedOption, setSelectedOption] = useState(null)

  const current = quiz[idx]
  const passMark = 4

  const startQuiz = () => {
    setView('quiz')
    setIdx(0)
    setScore(0)
    setDone(false)
    setShowAnswer(false)
    setSelectedOption(null)
  }

  const pick = (opt) => {
    setSelectedOption(opt)
    setShowAnswer(true)
    
    if (opt === current.answer) setScore(s => s + 1)

    setTimeout(() => {
      setShowAnswer(false)
      setSelectedOption(null)
      if (idx === quiz.length - 1) {
        setDone(true)
        if ((opt === current.answer ? score + 1 : score) >= passMark) onComplete(70)
      } else {
        setIdx(i => i + 1)
      }
    }, 1000) 
  }

  return (
    <div className="level-wrap">
      <h2>🛠️ Level 2: Tools & Quiz</h2>

      {view === 'learn' && (
        <>
          <p className="badge">Get familiar with common wiring tools. Then take a 5-question quiz.</p>
          <div className="level-grid" style={{gridTemplateColumns:'repeat(2, minmax(260px,1fr))'}}>
            {tools.map(t => (
              <div key={t.name} className="level-tile">
                <div className="level-title">{t.name}</div>
                <div style={{color:'var(--muted)', marginTop:8}}>{t.info}</div>
              </div>
            ))}
          </div>
          <div className="level-actions" style={{marginTop:14}}>
            <button className="btn" onClick={startQuiz}>Start Quiz</button>
          </div>
        </>
      )}

      {view === 'quiz' && (
        <>
          <div className="badge">Question {idx+1} / {quiz.length} • Score {score}</div>
          <h3>What tool matches this description?</h3>
          <p style={{opacity:.9}}>{current.prompt}</p>
          <div className="level-actions">
            {current.options.map(o => (
              <button
                key={o}
                className="btn"
                onClick={() => pick(o)}
                disabled={showAnswer} // prevent multiple clicks
              >
                {o}
              </button>
            ))}
          </div>

          {showAnswer && (
            <div style={{marginTop:10}}>
              {selectedOption === current.answer
                ? <div className="badge" style={{color:'var(--ok)'}}>✅ Correct!</div>
                : <div className="badge" style={{color:'var(--danger)'}}>❌ Wrong! Correct answer: {current.answer}</div>
              }
            </div>
          )}

          {done && (
            <div style={{marginTop:10}}>
              <div className="badge" style={{color: score >= passMark ? 'var(--ok)' : 'var(--danger)'}}>
                {score >= passMark ? `Passed! +60 XP` : `Score ${score}/${quiz.length} — need ${passMark} to pass`}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
