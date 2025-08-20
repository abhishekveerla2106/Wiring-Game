import React, { useState } from "react"

export default function UsernameModal({ initial = "", onSave, onClose }) {
  const [name, setName] = useState(initial)

  const handleSubmit = () => {
    if (name.trim() !== "") {
      onSave(name.trim())
    }
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Enter Your Name</h2>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name..."
          autoFocus
        />
        <div className="actions">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn" onClick={handleSubmit}>Save</button>
        </div>
      </div>
    </div>
  )
}
