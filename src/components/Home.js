import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <h1>Welcome to Customer Support Ticket Management System</h1>
      <p>
        Manage customer tickets, track issues, and keep your team aligned.
      </p>

      <div className="home-actions">
        <Link to="/tickets/new" className="btn-primary">
          + Create a Ticket
        </Link>
        <Link to="/dashboard" className="btn-secondary">
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default Home;
