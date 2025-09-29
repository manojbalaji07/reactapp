import React from "react";
import { Link } from "react-router-dom";
import StatusBadge from "./components/StatusBadge";
import PriorityBadge from "./components/PriorityBadge";
import "./TicketCard.css";

function TicketCard({ ticket }) {
  return (
    <Link to={`/tickets/${ticket.id}`} className="ticket-card">
      <h3 className="ticket-title">{ticket.subject}</h3>
      <p>{ticket.description.slice(0, 80)}...</p>
      <div className="ticket-meta">
        <StatusBadge status={ticket.status} />
        <PriorityBadge priority={ticket.priority} />
      </div>
    </Link>
  );
}

export default TicketCard;
