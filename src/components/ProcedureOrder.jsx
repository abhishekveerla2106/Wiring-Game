// Replace the entire ProcedureOrder.jsx file with this code
import React, { useState } from 'react'

export default function ProcedureOrder({ steps, correct, onSolved }) {
  const [arr, setArr] = useState(steps)

  const move = (idx, dir) => {
    const j = idx + dir
    if (j < 0 || j >= arr.length) return
    const copy = [...arr]
    const t = copy[idx]
    copy[idx] = copy[j]
    copy[j] = t
    setArr(copy)
    onSolved(copy) // Send updated order to parent
  }

  return (
    <div>
      <div className="steps">
        {arr.map((s, i) => (
          <div key={s} className="step-row">
            <div>{i+1}. {s}</div>
            <div className="arrows">
              <button className="btn" onClick={()=>move(i,-1)}>↑</button>
              <button className="btn" onClick={()=>move(i,+1)}>↓</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}