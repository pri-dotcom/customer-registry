import React, { useState } from "react";
import AgentSidebar from "../../components/AgentSidebar";
import Navbar from "../../components/Navbar";

const INITIAL_TICKETS = [
  { id: "CR-1014", customer: "Smitha Rao", category: "Internet Down", date: "2026-07-05", priority: "High", status: "Pending", assignedTo: "You", description: '"My broadband connection went completely red this morning. I tried power-cycling the fiber ONT box and router multiple times, but there is still no WAN link light. I need this running urgently for work."' },
  { id: "CR-1013", customer: "John Doe", category: "Billing Query", date: "2026-07-04", priority: "Medium", status: "In Progress", assignedTo: "You", description: '"I was double-charged on my auto-pay transaction for this monthly billing cycle."' }
];

export default function AssignedComplaints() {
  const [tickets, setTickets] = useState(() => {
    const saved = localStorage.getItem("cms_tickets");
    return saved ? JSON.parse(saved) : INITIAL_TICKETS;
  });

  const [selectedTicket, setSelectedTicket] = useState(null);
  const [statusInput, setStatusInput] = useState("");
  const [priorityInput, setPriorityInput] = useState("");
  
  // Chat State
  const [chatMessages, setChatMessages] = useState([
    { sender: "customer", text: "Hello, any update on my WAN link status?", time: "11:20 AM" },
    { sender: "agent", text: "Hi, I am checking the line connection from our backend console right now.", time: "11:22 AM" }
  ]);
  const [typedMessage, setTypedMessage] = useState("");

  const getPriorityStyle = (priority) => {
    if (priority === "High") return { color: "#EF4444", backgroundColor: "#FEE2E2" };
    if (priority === "Medium") return { color: "#D97706", backgroundColor: "#FEF3C7" };
    return { color: "#64748B", backgroundColor: "#F1F5F9" };
  };

  const getStatusStyle = (status) => {
    if (status === "Resolved") return { color: "#10B981", backgroundColor: "#D1FAE5" };
    if (status === "In Progress") return { color: "#2563EB", backgroundColor: "#DBEAFE" };
    return { color: "#D97706", backgroundColor: "#FEF3C7" };
  };

  const handleProcessClick = (ticket) => {
    setSelectedTicket(ticket);
    setStatusInput(ticket.status);
    setPriorityInput(ticket.priority);
  };

  const handleSaveChanges = () => {
    const updated = tickets.map((t) =>
      t.id === selectedTicket.id ? { ...t, status: statusInput, priority: priorityInput } : t
    );
    setTickets(updated);
    localStorage.setItem("cms_tickets", JSON.stringify(updated));
    setSelectedTicket(null);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!typedMessage.trim()) return;
    setChatMessages([...chatMessages, { sender: "agent", text: typedMessage, time: "Now" }]);
    setTypedMessage("");
  };

  const assignedToMe = tickets.filter(t => t.assignedTo === "You");

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#F8FAFC", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <AgentSidebar />
      <div style={{ flex: 1, marginLeft: "256px", boxSizing: "border-box" }}>
        <Navbar title="Assigned Complaints Queue" />

        <div style={{ padding: "0 40px 40px 40px" }}>
          {selectedTicket ? (
            <div>
              {/* Workspace Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
                <h1 style={{ fontSize: "22px", fontWeight: "700", color: "#1E293B", margin: 0 }}>Complaint Workspace</h1>
                <button onClick={() => setSelectedTicket(null)} style={{ padding: "8px 16px", backgroundColor: "#ffffff", color: "#475569", border: "1px solid #E2E8F0", borderRadius: "8px", fontWeight: "600", cursor: "pointer" }}>
                  ← Back to List
                </button>
              </div>

              {/* Main Workspace Layout */}
              <div style={{ display: "flex", gap: "24px", alignItems: "flex-start" }}>
                
                {/* LEFT MAIN WORKSPACE: Details & Messaging */}
                <div style={{ flex: 2, display: "flex", flexDirection: "column", gap: "24px" }}>
                  
                  {/* Ticket Information Card */}
                  <div style={{ backgroundColor: "#ffffff", padding: "24px", borderRadius: "16px", border: "1px solid #EEF2F6" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
                      <h2 style={{ fontSize: "18px", fontWeight: "700", color: "#1E293B", margin: 0 }}>Ticket #{selectedTicket.id}</h2>
                      <span style={{ color: "#94A3B8", fontSize: "13px" }}>Opened: {selectedTicket.date}</span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                      <div>
                        <span style={{ fontSize: "11px", fontWeight: "600", color: "#94A3B8", textTransform: "uppercase" }}>Customer</span>
                        <div style={{ fontSize: "15px", fontWeight: "700", color: "#1E293B" }}>{selectedTicket.customer}</div>
                      </div>
                      <div>
                        <span style={{ fontSize: "11px", fontWeight: "600", color: "#94A3B8", textTransform: "uppercase" }}>Category</span>
                        <div style={{ fontSize: "15px", fontWeight: "600", color: "#475569" }}>{selectedTicket.category}</div>
                      </div>
                    </div>
                    <div>
                      <span style={{ fontSize: "11px", fontWeight: "600", color: "#94A3B8", textTransform: "uppercase" }}>Issue Description</span>
                      <div style={{ backgroundColor: "#F8FAFC", padding: "12px 16px", borderRadius: "8px", color: "#475569", fontSize: "14px", marginTop: "6px", border: "1px solid #E2E8F0" }}>
                        {selectedTicket.description}
                      </div>
                    </div>
                  </div>

                  {/* CUSTOMER LIVE CHAT MESSAGING BOX */}
                  <div style={{ backgroundColor: "#ffffff", borderRadius: "16px", border: "1px solid #EEF2F6", display: "flex", flexDirection: "column", height: "350px", overflow: "hidden" }}>
                    <div style={{ padding: "16px 20px", borderBottom: "1px solid #F1F5F9", backgroundColor: "#FAFBFC" }}>
                      <h3 style={{ fontSize: "15px", fontWeight: "700", color: "#1E293B", margin: 0 }}>Live Chat with {selectedTicket.customer}</h3>
                    </div>

                    {/* Messages Body Scroll Area */}
                    <div style={{ flex: 1, padding: "20px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "12px", backgroundColor: "#F8FAFC" }}>
                      {chatMessages.map((msg, index) => (
                        <div key={index} style={{ alignSelf: msg.sender === "agent" ? "flex-end" : "flex-start", maxWidth: "70%" }}>
                          <div style={{ 
                            padding: "10px 14px", 
                            borderRadius: "12px", 
                            fontSize: "14px", 
                            lineHeight: "1.4",
                            backgroundColor: msg.sender === "agent" ? "#2563EB" : "#ffffff", 
                            color: msg.sender === "agent" ? "#ffffff" : "#1E293B",
                            boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                            border: msg.sender === "agent" ? "none" : "1px solid #E2E8F0"
                          }}>
                            {msg.text}
                          </div>
                          <div style={{ fontSize: "10px", color: "#94A3B8", textAlign: msg.sender === "agent" ? "right" : "left", marginTop: "4px" }}>
                            {msg.time}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Input Chat Controller Footer */}
                    <form onSubmit={handleSendMessage} style={{ padding: "12px 16px", borderTop: "1px solid #F1F5F9", display: "flex", gap: "12px", backgroundColor: "#ffffff" }}>
                      <input 
                        type="text" 
                        placeholder="Type your reply message to the customer..." 
                        value={typedMessage}
                        onChange={(e) => setTypedMessage(e.target.value)}
                        style={{ flex: 1, padding: "10px 16px", borderRadius: "8px", border: "1px solid #E2E8F0", outline: "none", fontSize: "14px" }}
                      />
                      <button type="submit" style={{ padding: "10px 20px", backgroundColor: "#2563EB", color: "#ffffff", border: "none", borderRadius: "8px", fontWeight: "600", cursor: "pointer", fontSize: "14px" }}>
                        Send
                      </button>
                    </form>
                  </div>

                </div>

                {/* RIGHT CONTROL PANEL: Status Modifier Form */}
                <div style={{ flex: 1, backgroundColor: "#ffffff", padding: "24px", borderRadius: "16px", border: "1px solid #EEF2F6" }}>
                  <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#1E293B", margin: "0 0 16px 0" }}>Update Ticket</h3>
                  <div style={{ marginBottom: "16px" }}>
                    <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Status</label>
                    <select value={statusInput} onChange={(e) => setStatusInput(e.target.value)} style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </div>
                  <div style={{ marginBottom: "24px" }}>
                    <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#475569", marginBottom: "6px" }}>Priority</label>
                    <select value={priorityInput} onChange={(e) => setPriorityInput(e.target.value)} style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>
                  <button onClick={handleSaveChanges} style={{ width: "100%", padding: "12px", backgroundColor: "#10B981", color: "#ffffff", border: "none", borderRadius: "8px", fontWeight: "600", cursor: "pointer", fontSize: "14px" }}>
                    Save Changes
                  </button>
                </div>

              </div>
            </div>
          ) : (
            /* Table Grid View Display Rule */
            <div style={{ backgroundColor: "#ffffff", padding: "32px", borderRadius: "24px", border: "1px solid #EEF2F6" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid #E2E8F0" }}>
                    <th style={{ padding: "12px 16px", color: "#64748B", fontSize: "13px" }}>Complaint ID</th>
                    <th style={{ padding: "12px 16px", color: "#64748B", fontSize: "13px" }}>Customer</th>
                    <th style={{ padding: "12px 16px", color: "#64748B", fontSize: "13px" }}>Category</th>
                    <th style={{ padding: "12px 16px", color: "#64748B", fontSize: "13px" }}>Date Assigned</th>
                    <th style={{ padding: "12px 16px", color: "#64748B", fontSize: "13px" }}>Priority</th>
                    <th style={{ padding: "12px 16px", color: "#64748B", fontSize: "13px" }}>Status</th>
                    <th style={{ padding: "12px 16px", textAlign: "center" }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {assignedToMe.map((ticket) => (
                    <tr key={ticket.id} style={{ borderBottom: "1px solid #F1F5F9" }}>
                      <td style={{ padding: "20px 16px", fontWeight: "600", color: "#2563EB" }}>{ticket.id}</td>
                      <td style={{ padding: "20px 16px", fontWeight: "700", color: "#1E293B" }}>{ticket.customer}</td>
                      <td style={{ padding: "20px 16px", color: "#475569" }}>{ticket.category}</td>
                      <td style={{ padding: "20px 16px", color: "#64748B" }}>{ticket.date}</td>
                      <td style={{ padding: "20px 16px" }}>
                        <span style={{ padding: "4px 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "700", ...getPriorityStyle(ticket.priority) }}>{ticket.priority}</span>
                      </td>
                      <td style={{ padding: "20px 16px" }}>
                        <span style={{ padding: "4px 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "700", ...getStatusStyle(ticket.status) }}>{ticket.status}</span>
                      </td>
                      <td style={{ padding: "20px 16px", textAlign: "center" }}>
                        <button onClick={() => handleProcessClick(ticket)} style={{ padding: "8px 20px", backgroundColor: "#2563EB", color: "#ffffff", border: "none", borderRadius: "8px", fontWeight: "600", cursor: "pointer" }}>
                          Process
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}