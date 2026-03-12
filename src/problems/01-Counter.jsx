import React, { useState } from "react";

export const meta = {
  id: "counter",
  title: "Bouncing Counter",
  description: "A counter that counts up to 10 then back down to 0, toggling direction automatically.",
  tags: ["useState", "conditional logic"],
  difficulty: "easy",
};

export default function Counter() {
  const [count, setCount] = useState(0);
  const [isIncreasing, setIsIncreasing] = useState(true);

  const handleClick = () => {
    setCount((prev) => {
      if (prev === 10) {
        setIsIncreasing(false);
        return prev - 1;
      }
      if (prev === 0) {
        setIsIncreasing(true);
        return prev + 1;
      }
      return isIncreasing ? prev + 1 : prev - 1;
    });
  };

  return (
    <div style={{ textAlign: "center", padding: "30px", fontFamily: "monospace" }}>
      <div style={{
        fontSize: "72px",
        fontWeight: "bold",
        color: isIncreasing ? "#3fb950" : "#f78166",
        transition: "color 0.3s",
        lineHeight: 1,
        marginBottom: "16px"
      }}>
        {count}
      </div>
      <div style={{ color: "#8b949e", fontSize: "13px", marginBottom: "20px" }}>
        Direction: {isIncreasing ? "↑ Increasing" : "↓ Decreasing"}
      </div>
      <button
        onClick={handleClick}
        style={{
          padding: "10px 28px",
          background: "#1f3a5f",
          border: "1px solid #1f6feb",
          color: "#58a6ff",
          borderRadius: "6px",
          fontSize: "14px",
          fontFamily: "inherit",
          cursor: "pointer",
        }}
      >
        Click
      </button>
    </div>
  );
}
