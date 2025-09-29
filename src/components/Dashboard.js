import React, { useEffect, useState } from "react";
import { getTickets } from "../utils/api";
import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";
import "./Dashboard.css";

function Dashboard() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTickets() {
      try {
        const data = await getTickets();
        setTickets(data);
      } catch (error) {
        console.error("Failed to load tickets", error);
      } finally {
        setLoading(false);
      }
    }
    fetchTickets();
  }, []);

  const total = tickets.length;
  const open = tickets.filter((t) => t.status === "OPEN").length;
  const inProgress = tickets.filter((t) => t.status === "IN_PROGRESS").length;
  const closed = tickets.filter((t) => t.status === "CLOSED").length;

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <div className="stats">
            <div className="stat-card">
              <h2>{total}</h2>
              <p>Total Tickets</p>
            </div>
            <div className="stat-card">
              <h2>{open}</h2>
              <p>Open</p>
            </div>
            <div className="stat-card">
              <h2>{inProgress}</h2>
              <p>In Progress</p>
            </div>
            <div className="stat-card">
              <h2>{closed}</h2>
              <p>Closed</p>
            </div>
          </div>

          <h2>Recent Tickets</h2>
          <ul className="recent-tickets">
            {tickets.slice(0, 5).map((ticket) => (
              <li key={ticket.id}>
                <span>{ticket.subject}</span>
                <StatusBadge status={ticket.status} />
                <PriorityBadge priority={ticket.priority} />
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default Dashboard;
