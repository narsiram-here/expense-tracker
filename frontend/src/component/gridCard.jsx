import React from "react";

const gridCard = ({ title, value, subtitle, progress }) => (
  <div className="gridCard">
    <h2>{title}</h2>
    <h3>{value}</h3>
    {subtitle && <p>{subtitle}</p>}
    {progress !== undefined && (
      <div className="budget-track">
        <div className="budget-fill" style={{ width: `${progress}%` }} />
      </div>
    )}
  </div>
);

export default gridCard;