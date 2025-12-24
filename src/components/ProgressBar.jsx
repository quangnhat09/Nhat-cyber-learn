import React from "react";

export default function ProgressBar({ percent=0 }) {
  const p = Math.min(100, Math.max(0, percent));
  return (
    <div className="progress">
      <div className="progress-inner" style={{ width: `${p}%` }} />
      <div className="progress-label">{p.toFixed(0)}%</div>
    </div>
  );
}
