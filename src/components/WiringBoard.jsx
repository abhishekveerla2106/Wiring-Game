import React, { useMemo, useRef, useState, useEffect } from 'react'
import WireConnection from "./WireConnection";

/**
 * WiringBoard
 * Left side: colored plugs (draggable). Right side: labeled sockets (droppable).
 * Draws SVG lines between matched pairs. Validates correctness.
 *
 * props:
 *  - items: [{ id, color, label }]
 *  - awardOnPerfect: number (XP awarded on perfect match)
 *  - onPerfect: () => void (called when user hits "Check" and all matches are correct)
 *  - compact?: boolean (smaller board for Level 3)
 */
export default function WiringBoard({ items, awardOnPerfect = 0, onPerfect, compact=false }) {
  const [connections, setConnections] = useState([]) // {from, to}
  const [hoverId, setHoverId] = useState(null)
  const leftRefs = useRef({})
  const rightRefs = useRef({})
  const boxRef = useRef(null)
  const [lines, setLines] = useState([]) // [{x1,y1,x2,y2,color,correct}]

  // shuffle right side order so it's not aligned
  const rightOrder = useMemo(() => {
    return [...items].sort(() => Math.random() - 0.5)
  }, [items])

  // recompute lines after render / resize / connections
  useEffect(() => {
    const calc = () => {
      if (!boxRef.current) return
      const box = boxRef.current.getBoundingClientRect()
      const ls = connections.map(conn => {
        const l = leftRefs.current[conn.from]?.getBoundingClientRect()
        const r = rightRefs.current[conn.to]?.getBoundingClientRect()
        if (!l || !r) return null
        const x1 = (l.left + l.right)/2 - box.left
        const y1 = (l.top + l.bottom)/2 - box.top
        const x2 = (r.left + r.right)/2 - box.left
        const y2 = (r.top + r.bottom)/2 - box.top
        const color = items.find(i=>i.id===conn.from)?.color || '#888'
        const correct = conn.from === conn.to
        return { x1, y1, x2, y2, color, correct }
      }).filter(Boolean)
      setLines(ls)
    }
    calc()
    const onResize = () => calc()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [connections, items])

  const onDragStart = (e, id) => {
    e.dataTransfer.setData('text/plain', id)
  }
  const onDragOver = (e) => {
    e.preventDefault()
  }
  const onDrop = (e, targetId) => {
    const fromId = e.dataTransfer.getData('text/plain')
    if (!fromId) return
    // prevent duplicate use of a left plug or right socket
    const usedLeft = connections.some(c => c.from === fromId)
    const usedRight = connections.some(c => c.to === targetId)
    if (usedLeft || usedRight) return
    setConnections(prev => [...prev, { from: fromId, to: targetId }])
  }
  const reset = () => setConnections([])

  const allMatched = connections.length === items.length
  const allCorrect = allMatched && connections.every(c => c.from === c.to)

  return (
    <div className="board" ref={boxRef} style={compact ? {minHeight: 360} : undefined}>
      {/* LEFT: colored plugs (no labels) */}
      <div className="board-col">
        {items.map(i => (
          <div
            key={i.id}
            className="plug"
            draggable
            onDragStart={(e)=>onDragStart(e, i.id)}
            ref={el => (leftRefs.current[i.id] = el)}
            title="Drag this plug onto the correct socket"
            style={{opacity: connections.some(c=>c.from===i.id) ? .6 : 1}}
          >
            <div className="pin" style={{ background: i.color }} />
            <div style={{color:'var(--muted)'}}>Wire</div>
          </div>
        ))}
      </div>

      {/* RIGHT: sockets with labels (shuffled) */}
      <div className="board-col">
        {rightOrder.map(i => (
          <div
            key={i.id}
            className={`socket ${hoverId===i.id ? 'drop-ok':''}`}
            onDragOver={onDragOver}
            onDrop={(e)=>onDrop(e, i.id)}
            onMouseEnter={()=>setHoverId(i.id)}
            onMouseLeave={()=>setHoverId(null)}
            ref={el => (rightRefs.current[i.id] = el)}
            style={{opacity: connections.some(c=>c.to===i.id) ? .7 : 1}}
            title="Drop the matching wire here"
          >
            <div className="pin" style={{ background:'#888' }} />
            <div style={{fontWeight:700}}>{i.label}</div>
          </div>
        ))}
      </div>

      {/* SVG lines */}
      <svg className="line-svg">
        {lines.map((ln, idx) => (
          <line
            key={idx}
            x1={ln.x1} y1={ln.y1}
            x2={ln.x2} y2={ln.y2}
            stroke={ln.correct ? ln.color : '#888'}
            strokeWidth="4"
            strokeOpacity={ln.correct ? 0.95 : 0.5}
          />
        ))}
      </svg>

      <div className="level-actions" style={{marginTop:12}}>
        <button className="btn" onClick={reset}>Reset</button>
        <button className="btn" disabled={!allMatched} onClick={() => allCorrect && onPerfect ? onPerfect() : alert(allMatched ? 'Some matches are wrong. Fix the red/grey lines.' : 'Connect all wires first.')}>
          {allMatched ? 'Check Answers' : 'Connect All'}
        </button>
        <span className="badge">{connections.length}/{items.length} connected</span>
        {allCorrect && <span className="badge" style={{color:'var(--ok)'}}>Perfect!</span>}
      </div>
    </div>
  )
}
