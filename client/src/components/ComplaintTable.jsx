import React, { useState } from "react";

export default function ComplaintTable() {
  // 1. Manage state to track which row is currently expanded
  const [expandedId, setExpandedId] = useState(null);

  // Sample production log matching image_ab4a24.png perfectly
  const complaintsData = [
    {
      id: "CMP-4829",
      category: "Billing Error",
      submissionDate: "Jul 02, 2026",
      priority: "High",
      status: "Pending",
      description: "User was double-charged during the monthly subscription renewal processing phase. Stripe gateway logs indicate an idempotent key duplication conflict.",
      assignedTo: "Finance Support Desk A",
    },
    {
      id: "CMP-3921",
      category: "Account Access Failure",
      submissionDate: "Jun 28, 2026",
      priority: "Medium",
      status: "Resolved",
      description: "Two-factor authentication SMS token requests failing for international carrier routing backbones. Updated regional cellular gateway configs.",
      assignedTo: "IAM Security Systems Group",
    },
    {
      id: "CMP-2018",
      category: "Service Interruption",
      submissionDate: "Jun 15, 2026",
      priority: "Low",
      status: "Resolved",
      description: "Intermittent database connection pools saturated on regional microservice container instances due to an unoptimized indexed inner join lookup execution loop.",
      assignedTo: "Site Reliability Engineers Cluster 4",
    },
  ];

  // Toggle rows logic handler
  const handleToggleDetails = (id) => {
    if (expandedId === id) {
      setExpandedId(null); // Collapse if clicked again
    } else {
      setExpandedId(id); // Expand selection
    }
  };

  // Helper styles for operational status pills matching image_ab4a24.png
  const getStatusStyle = (status) => {
    if (status === "Pending") return { backgroundColor: "#FEF3C7", color: "#D97706" };
    return { backgroundColor: "#D1FAE5", color: "#059669" };
  };

  const getPriorityStyle = (priority) => {
    if (priority === "High") return { backgroundColor: "#FEE2E2", color: "#DC2626" };
    if (priority === "Medium") return { backgroundColor: "#FFFBEB", color: "#D97706" };
    return { backgroundColor: "#F1F5F9", color: "#475569" };
  };

  return (
    <div style={{ width: "100%", overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "14px" }}>
        <thead>
          <tr style={{ color: "#94a3b8", fontWeight: "600", borderBottom: "1px solid #f1f5f9" }}>
            <th style={{ padding: "16px 8px" }}>Complaint ID</th>
            <th style={{ padding: "16px 8px" }}>Category</th>
            <th style={{ padding: "16px 8px" }}>Submission Date</th>
            <th style={{ padding: "16px 8px" }}>Priority</th>
            <th style={{ padding: "16px 8px" }}>Status</th>
            <th style={{ padding: "16px 8px", textAlign: "right" }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {complaintsData.map((row) => {
            const isExpanded = expandedId === row.id;
            return (
              <React.Fragment key={row.id}>
                {/* Master Matrix Table Data Row */}
                <tr style={{ 
                  borderBottom: isExpanded ? "none" : "1px solid #f8fafc", 
                  backgroundColor: isExpanded ? "#f8fafc" : "transparent",
                  transition: "background-color 0.2s ease" 
                }}>
                  <td style={{ padding: "20px 8px", color: "#2563eb", fontWeight: "700" }}>{row.id}</td>
                  <td style={{ padding: "20px 8px", color: "#1e293b", fontWeight: "600" }}>{row.category}</td>
                  <td style={{ padding: "20px 8px", color: "#64748b" }}>{row.submissionDate}</td>
                  <td style={{ padding: "20px 8px" }}>
                    <span style={{ padding: "4px 12px", borderRadius: "12px", fontSize: "12px", fontWeight: "700", ...getPriorityStyle(row.priority) }}>
                      {row.priority}
                    </span>
                  </td>
                  <td style={{ padding: "20px 8px" }}>
                    <span style={{ padding: "4px 12px", borderRadius: "12px", fontSize: "12px", fontWeight: "700", ...getStatusStyle(row.status) }}>
                      {row.status}
                    </span>
                  </td>
                  <td style={{ padding: "20px 8px", textAlign: "right" }}>
                    {/* Functional Active Trigger Interaction */}
                    <button 
                      onClick={() => handleToggleDetails(row.id)}
                      style={{ 
                        background: "none", 
                        border: "none", 
                        color: "#2563eb", 
                        fontWeight: "600", 
                        cursor: "pointer", 
                        fontSize: "14px",
                        padding: 0,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px"
                      }}
                    >
                      {isExpanded ? "Hide Details ↑" : "View Details →"}
                    </button>
                  </td>
                </tr>

                {/* 2. DYNAMIC EXPANDABLE LOGICAL PANEL VIEW */}
                {isExpanded && (
                  <tr>
                    <td colSpan="6" style={{ backgroundColor: "#f8fafc", padding: "0 24px 24px 24px" }}>
                      <div style={{ 
                        backgroundColor: "#ffffff", 
                        border: "1px solid #e2e8f0", 
                        borderRadius: "12px", 
                        padding: "20px", 
                        boxShadow: "0 4px 6px -1px rgba(0,0,0,0.01)" 
                      }}>
                        <h4 style={{ margin: "0 0 10px 0", color: "#1e293b", fontSize: "15px", fontWeight: "700" }}>
                          Full System Log Description ({row.id})
                        </h4>
                        <p style={{ margin: "0 0 16px 0", color: "#475569", lineHeight: "1.6", fontSize: "13.5px" }}>
                          {row.description}
                        </p>
                        <div style={{ display: "flex", gap: "24px", fontSize: "12px", borderTop: "1px solid #f1f5f9", paddingTop: "12px" }}>
                          <div>
                            <span style={{ color: "#94a3b8", fontWeight: "600" }}>Escalation Target Group:</span>{" "}
                            <span style={{ color: "#475569", fontWeight: "700" }}>{row.assignedTo}</span>
                          </div>
                          <div>
                            <span style={{ color: "#94a3b8", fontWeight: "600" }}>SLA Validation:</span>{" "}
                            <span style={{ color: "#10b981", fontWeight: "700" }}>Active (Healthy)</span>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}