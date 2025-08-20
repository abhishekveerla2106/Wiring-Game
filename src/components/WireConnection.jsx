import React from "react";

const WireConnection = ({ id, color, side, onConnect }) => {
  const handleDragStart = (e) => {
    e.dataTransfer.setData("wireColor", color);
  };

  const handleDrop = (e) => {
    const draggedColor = e.dataTransfer.getData("wireColor");
    if (draggedColor === color) {
      onConnect(true);
      alert(`✅ Correct! Connected ${color} wire`);
    } else {
      onConnect(false);
      alert(`❌ Wrong! ${draggedColor} doesn't match ${color}`);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault(); 
  };

  return (
    <div
      draggable={side === "left"}
      onDragStart={handleDragStart}
      onDrop={side === "right" ? handleDrop : undefined}
      onDragOver={side === "right" ? handleDragOver : undefined}
      className={`w-10 h-10 rounded-full cursor-pointer`}
      style={{
        backgroundColor: color,
        border: "2px solid white",
      }}
    ></div>
  );
};

export default WireConnection;
