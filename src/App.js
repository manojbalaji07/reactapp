// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// // Core components
// import Navbar from "./components/Navbar";
// import Sidebar from "./components/Sidebar";
// import TicketList from "./components/TicketList";
// import TicketDetail from "./components/TicketDetail";
// import CreateTicket from "./components/CreateTicket";

// // Optional utility components
// import LoadingSpinner from "./components/LoadingSpinner";
// import ErrorMessage from "./components/ErrorMessage";

// function App() {
//   // Filters state (shared across Sidebar + TicketList)
//   const [filters, setFilters] = React.useState({
//     status: "ALL",
//     priority: "ALL",
//   });

//   return (
//     <Router>
//       <div className="flex flex-col h-screen">
//         {/* Top Navbar */}
//         <Navbar />

//         <div className="flex flex-1 overflow-hidden">
//           {/* Sidebar (filters + create button) */}
//           <Sidebar filters={filters} setFilters={setFilters} />

//           {/* Main content area */}
//           <main className="flex-1 p-4 overflow-auto bg-gray-50">
//             <Routes>
//               {/* Ticket list page */}
//               <Route path="/" element={<TicketList filters={filters} />} />

//               {/* Create new ticket */}
//               <Route path="/tickets/new" element={<CreateTicket />} />

//               {/* Ticket detail page */}
//               <Route path="/tickets/:id" element={<TicketDetail />} />

//               {/* Fallback route */}
//               <Route
//                 path="*"
//                 element={<ErrorMessage message="Page not found." />}
//               />
//             </Routes>
//           </main>
//         </div>
//       </div>
//     </Router>
//   );
// }

// export default App;

import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Core components
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import TicketList from "./components/TicketList";
import TicketDetail from "./components/TicketDetail";
import CreateTicket from "./components/CreateTicket";
import Login from "./components/Login";

// New components
import Home from "./components/Home";
import Dashboard from "./components/Dashboard";

// Utility components
import ErrorMessage from "./components/ErrorMessage";

// Styles
import "./App.css";

function App() {
  // Authentication state
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // Filters state (shared across Sidebar + TicketList)
  const [filters, setFilters] = useState({
    status: "ALL",
    priority: "ALL",
  });

  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  // If not authenticated, show login page
  if (!isAuthenticated) {
    return (
      <Router>
        <div className="app-container">
          <Routes>
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
      </Router>
    );
  }

  // Authenticated app layout
  return (
    <Router>
      <div className="app-container flex flex-col h-screen">
        {/* Top Navbar */}
        <Navbar user={user} onLogout={handleLogout} />

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar (filters + actions) */}
          <Sidebar filters={filters} setFilters={setFilters} user={user} />

          {/* Main content */}
          <main className="main-content flex-1 overflow-auto">
            <Routes>
              {/* Home Page */}
              <Route path="/" element={<Home user={user} />} />

              {/* Dashboard */}
              <Route path="/dashboard" element={<Dashboard user={user} />} />

              {/* Ticket list */}
              <Route path="/tickets" element={<TicketList filters={filters} />} />

              {/* Create new ticket */}
              <Route path="/tickets/new" element={<CreateTicket user={user} />} />

              {/* Ticket detail */}
              <Route path="/tickets/:id" element={<TicketDetail user={user} />} />

              {/* Login redirect */}
              <Route path="/login" element={<Navigate to="/" replace />} />

              {/* Fallback */}
              <Route
                path="*"
                element={<ErrorMessage message="Page not found." />}
              />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;

