import React from 'react'
import Confetti from 'react-confetti'

export default function ConfettiPop() {
  // Fullscreen confetti burst (one-shot)
  return <Confetti numberOfPieces={250} recycle={false} />
}
