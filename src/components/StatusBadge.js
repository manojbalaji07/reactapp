import React from "react";
import "./StatusBadge.css";

function StatusBadge({ status }) {
  let className = "status-badge ";
  if (status === "OPEN") className += "status-open";
  if (status === "IN_PROGRESS") className += "status-inprogress";
  if (status === "CLOSED") className += "status-closed";

  return <span className={className}>{status}</span>;
}

export default StatusBadge;
