import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Complaints from "./pages/Complaints";
import Feedback from "./pages/Feedback";
import RaiseComplaint from "./pages/RaiseComplaint";
import Messages from "./pages/Messages";
import Profile from "./pages/Profile";
import FeedbackHistory from "./pages/FeedbackHistory";

// Agent Pages
import AgentDashboard from "./pages/agent/AgentDashboard";
import AssignedComplaints from "./pages/agent/AssignedComplaints";
import ComplaintDetails from "./pages/agent/ComplaintDetails";
import Feedbacks from "./pages/agent/Feedbacks";
import Reports from "./pages/agent/Reports";
import AgentProfile from "./pages/agent/Profile";

export default function App() {
  const [userEmail, setUserEmail] = useState(
    localStorage.getItem("userEmail") || ""
  );

  const [userName, setUserName] = useState("Smitha");

  return (
    <Router>
      <Routes>

        {/* LOGIN */}
        <Route path="/" element={<Login />} />

        {/* ================= CUSTOMER ================= */}

        <Route
          path="/dashboard"
          element={
            <Dashboard
              userEmail={userEmail}
              userName={userName}
            />
          }
        />

        <Route
          path="/complaints"
          element={
            <Complaints
              userEmail={userEmail}
              userName={userName}
            />
          }
        />

        <Route
          path="/raise-complaint"
          element={
            <RaiseComplaint
              userEmail={userEmail}
              userName={userName}
            />
          }
        />

        <Route
          path="/feedback"
          element={
            <Feedback
              userEmail={userEmail}
              userName={userName}
            />
          }
        />

        <Route
          path="/feedback-history"
          element={
            <FeedbackHistory
              userEmail={userEmail}
              userName={userName}
            />
          }
        />

        <Route
          path="/messages"
          element={
            <Messages
              userEmail={userEmail}
              userName={userName}
            />
          }
        />

        <Route
          path="/profile"
          element={
            <Profile
              userEmail={userEmail}
              userName={userName}
              setUserName={setUserName}
            />
          }
        />

        {/* ================= AGENT ================= */}

        <Route
          path="/agent/dashboard"
          element={<AgentDashboard />}
        />

        <Route
          path="/agent/assigned"
          element={<AssignedComplaints />}
        />

        <Route
          path="/agent/all-complaints"
          element={<ComplaintDetails />}
        />

        <Route
          path="/agent/feedback"
          element={<Feedbacks />}
        />

        <Route
          path="/agent/reports"
          element={<Reports />}
        />

        <Route
          path="/agent/profile"
          element={<AgentProfile />}
        />

      </Routes>
    </Router>
  );
}