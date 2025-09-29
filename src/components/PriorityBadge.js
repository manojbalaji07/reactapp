import React from "react";
import "./PriorityBadge.css";

function PriorityBadge({ priority }) {
  let className = "priority-badge ";
  if (priority === "LOW") className += "priority-low";
  if (priority === "MEDIUM") className += "priority-medium";
  if (priority === "HIGH") className += "priority-high";

  return <span className={className}>{priority}</span>;
}

export default PriorityBadge;
