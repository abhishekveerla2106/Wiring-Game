import React, { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";

const WIRES = [
  { id: "live", color: "#ef4444", label: "Live (Phase)" },
  { id: "neutral", color: "#3b82f6", label: "Neutral" },
  { id: "earth", color: "#f59e0b", label: "Earth (Ground)" },
];

export default function Level1({ onComplete }) {
  const leftOrder = useRef([...WIRES]); // colors
  const rightOrder = useRef([...WIRES].sort(() => Math.random() - 0.5)); // shuffled labels

  const boardRef = useRef(null);
  const leftRefs = useRef(Object.fromEntries(WIRES.map(w => [w.id, React.createRef()])));
  const rightRefs = useRef(Object.fromEntries(WIRES.map(w => [w.id, React.createRef()])));

  const [connections, setConnections] = useState({});
  const [dragging, setDragging] = useState(null);

  // Completion
  useEffect(() => {
    if (Object.keys(connections).length === WIRES.length) {
      // 🎉 Bigger, longer Confetti Blast
      confetti({
        particleCount: 600,
        spread: 200,
        startVelocity: 60,
        gravity: 0.8,
        ticks: 250, // stays longer on screen
        origin: { y: 0.6 },
      });
      const t = setTimeout(() => onComplete(50), 1200);
      return () => clearTimeout(t);
    }
  }, [connections, onComplete]);

  const centerOf = (el) => {
    const board = boardRef.current?.getBoundingClientRect();
    const pin = el?.getBoundingClientRect();
    if (!board || !pin) return { x: 0, y: 0 };
    return {
      x: pin.left - board.left + pin.width / 2,
      y: pin.top - board.top + pin.height / 2,
    };
  };

  const onStartDrag = (id) => (e) => {
    if (connections[id]) return;
    e.preventDefault();
    const start = centerOf(leftRefs.current[id].current);
    const board = boardRef.current?.getBoundingClientRect();
    setDragging({
      id,
      start,
      mouse: { x: e.clientX - board.left, y: e.clientY - board.top },
    });
  };

  const onMouseMove = (e) => {
    if (!dragging) return;
    const board = boardRef.current?.getBoundingClientRect();
    setDragging((d) => ({
      ...d,
      mouse: { x: e.clientX - board.left, y: e.clientY - board.top },
    }));
  };

  const onMouseUp = () => {
    if (!dragging) return;
    const { id } = dragging;
    const targetEl = rightRefs.current[id].current;
    const targetCenter = centerOf(targetEl);

    const dx = dragging.mouse.x - targetCenter.x;
    const dy = dragging.mouse.y - targetCenter.y;
    const dist = Math.hypot(dx, dy);

    if (dist < 30) {
      setConnections((prev) => ({ ...prev, [id]: true }));
    }
    setDragging(null);
  };

  // Build wire paths
  const segments = Object.keys(connections).map((id) => ({
    id,
    start: centerOf(leftRefs.current[id].current),
    end: centerOf(rightRefs.current[id].current),
  }));
  if (dragging)
    segments.push({
      id: dragging.id,
      start: dragging.start,
      end: dragging.mouse,
      temp: true,
    });

  // ✅ Curved wire
  const curvePath = (a, b) => {
    const dx = (b.x - a.x) * 0.6;
    const midX1 = a.x + dx;
    const midX2 = b.x - dx;
    return `M ${a.x},${a.y} C ${midX1},${a.y} ${midX2},${b.y} ${b.x},${b.y}`;
  };

  return (
    <div className="level-wrap select-none relative">
      {/* Transparent Info Box */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-6 py-4 rounded-xl shadow-lg z-50">
        <h2 className="text-xl font-bold">⚡ Understanding Wires</h2>
        <p className="text-sm">Before we begin, here are the three main types of household electrical wires:</p>
        <ul className="list-disc pl-6 text-left mt-2 text-sm">
          <li><span className="font-bold text-red-500">Live (Phase)</span> – Carries current to appliances.</li>
          <li><span className="font-bold text-blue-500">Neutral</span> – Completes the circuit and carries current back.</li>
          <li><span className="font-bold text-yellow-500">Earth (Ground)</span> – Safety wire to prevent shocks.</li>
        </ul>
      </div>

      <div className="mt-32 text-center">
        <h2 className="level-title text-xl font-bold">🔌 Level 1: Connect the Wires</h2>
        <p>Drag from a <b>colored wire</b> on the left to the correct <b>name</b> on the right.</p>
      </div>

      <div
        ref={boardRef}
        className="board relative mt-6 bg-transparent"
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
      >
       {/* SVG wires below plugs but above board */}
<svg className="line-svg absolute top-0 left-0 w-full h-full z-20 pointer-events-none">
  {segments.map((seg, i) => (
    <path
  key={i}
  d={curvePath(seg.start, seg.end)}
  fill="none"
  stroke={WIRES.find((w) => w.id === seg.id).color}
  strokeWidth={dragging?.id === seg.id ? 12 : 10} // Increased from 10/8 to 12/10
  strokeLinecap="round"
  strokeLinejoin="round"
  style={{
    filter:
      dragging?.id === seg.id
        ? `drop-shadow(0px 0px 12px ${WIRES.find((w) => w.id === seg.id).color})`
        : "drop-shadow(0px 0px 8px rgba(0,0,0,0.8))", // Increased shadow
  }}
/>
  ))}
</svg>


        {/* LEFT side: colors */}
        <div className="board-col relative z-30">
          {leftOrder.current.map(({ id, color }) => (
            <div
              key={id}
              className="plug"
              style={{ opacity: connections[id] ? 0.4 : 1 }}
              onMouseDown={onStartDrag(id)}
            >
              <div
                ref={leftRefs.current[id]}
                className="pin transition-all duration-200"
                style={{
                  background: color,
                  boxShadow:
                    dragging?.id === id
                      ? `0 0 15px 5px ${color}`
                      : "0 0 4px rgba(0,0,0,0.5)",
                }}
              />
            </div>
          ))}
        </div>

        {/* RIGHT side: labels */}
        <div className="board-col relative z-30">
          {rightOrder.current.map(({ id, label }) => (
            <div
              key={id}
              className="socket bg-black/40 rounded-lg px-2 py-1"
              style={{ opacity: connections[id] ? 0.4 : 1 }}
            >
              <span>{label}</span>
              <div ref={rightRefs.current[id]} className="pin socket-pin" />
            </div>
          ))}
        </div>
      </div>

      <div className="xp-label mt-4 text-white">
        Connected: {Object.keys(connections).length} / {WIRES.length}
      </div>
    </div>
  );
}
