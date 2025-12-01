// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import "./index.css";
import "./app.css";

// FCFS Page component
function FCFSPage() {
  const navigate = useNavigate();

  const defaultProcesses = [
    { id: "P1", arrivalTime: 0, burstTime: 5 },
    { id: "P2", arrivalTime: 2, burstTime: 3 },
    { id: "P3", arrivalTime: 6, burstTime: 2 },
    { id: "P4", arrivalTime: 7, burstTime: 3 },
  ];

  const [processes, setProcesses] = React.useState(defaultProcesses);
  const [ganttChartData, setGanttChartData] = React.useState([]);

  const handleInputChange = (index, field, value) => {
    const updatedProcesses = [...processes];
    updatedProcesses[index][field] = Number(value);
    setProcesses(updatedProcesses);
  };

  React.useEffect(() => {
    let currentTime = 0;
    const updatedGantt = [];
    const updatedProcesses = processes.map((p) => ({ ...p }));

    updatedProcesses.forEach((p) => {
      currentTime = Math.max(currentTime, p.arrivalTime);
      p.completionTime = currentTime + p.burstTime;
      p.turnaroundTime = p.completionTime - p.arrivalTime;
      p.waitingTime = p.turnaroundTime - p.burstTime;

      updatedGantt.push({ id: p.id, start: currentTime, end: p.completionTime });
      currentTime = p.completionTime;
    });

    setProcesses(updatedProcesses);
    setGanttChartData(updatedGantt);
  }, [processes]);

  const cellStyle = { border: "1px solid #fff", padding: "8px", textAlign: "center" };
  const headerStyle = { ...cellStyle, backgroundColor: "#8b5cf6", color: "#fff", fontWeight: "bold" };
  const ganttItemStyle = {
    backgroundColor: "#8b5cf6",
    color: "#fff",
    borderRadius: "20px",
    padding: "10px 20px",
    margin: "0 4px",
    minWidth: "40px",
    textAlign: "center",
    display: "inline-block",
  };

  return (
    <div className="app-container">
      <section className="fcfs-container">
        <h2>First Come First Serve Scheduling</h2>
        <button
          onClick={() => navigate("/")} // Back to home
          style={{
            marginBottom: "10px",
            padding: "8px 16px",
            backgroundColor: "#8b5cf6",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          ⬅ Back
        </button>

        <table>
          <thead>
            <tr>
              <th style={headerStyle}>PROCESS</th>
              <th style={headerStyle}>ARRIVAL TIME</th>
              <th style={headerStyle}>BURST TIME</th>
              <th style={headerStyle}>COMPLETION</th>
              <th style={headerStyle}>TURNAROUND</th>
              <th style={headerStyle}>WAITING</th>
            </tr>
          </thead>
          <tbody>
            {processes.map((p, i) => (
              <tr key={p.id}>
                <td style={cellStyle}>{p.id}</td>
                <td style={cellStyle}>
                  <input
                    type="number"
                    value={p.arrivalTime}
                    onChange={(e) => handleInputChange(i, "arrivalTime", e.target.value)}
                    style={{ width: "60px", textAlign: "center", color: "#fff", background: "transparent", border: "1px solid #fff" }}
                  />
                </td>
                <td style={cellStyle}>
                  <input
                    type="number"
                    value={p.burstTime}
                    onChange={(e) => handleInputChange(i, "burstTime", e.target.value)}
                    style={{ width: "60px", textAlign: "center", color: "#fff", background: "transparent", border: "1px solid #fff" }}
                  />
                </td>
                <td style={cellStyle}>{p.completionTime ?? "-"}</td>
                <td style={cellStyle}>{p.turnaroundTime ?? "-"}</td>
                <td style={cellStyle}>{p.waitingTime ?? "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>Gantt Chart</h2>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", marginBottom: 10 }}>
          {ganttChartData.map((p) => (
            <div key={p.id} style={ganttItemStyle}>{p.id}</div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold" }}>
          {ganttChartData.map((p) => (
            <div key={`${p.id}-time`} style={{ margin: "0 12px" }}>{p.start}</div>
          ))}
          {ganttChartData.length > 0 && <div>{ganttChartData[ganttChartData.length - 1].end}</div>}
        </div>
      </section>
    </div>
  );
}

// Main App component
export default function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Sidebar */}
        <aside className="bg-gray-800">
          <img src="Dave.jpg" className="profile-fb" />
          <h2>DAVE A. SUMAGANG</h2>
          <p>Web Designer</p>
          <div className="contact">
            <p>📧 <a href="mailto:sumagangdave2004@gmail.com">sumagangdave2004@gmail.com</a></p>
            <p>📞 +63 955 358 0854</p>
            <p>🌍 Cordova, Cebu</p>
          </div>
          <hr />
          <h2>Skills</h2>
          <ul>
            <li>✔ Web Design</li>
            <li>✔ UI/UX Design</li>
            <li>✔ Frontend Development</li>
            <li>✔ React & Tailwind CSS</li>
          </ul>
          <h2>Language</h2>
          <p>English, Filipino</p>
          <h2>Social Media</h2>
          <div className="social-links">
            <a href="https://www.facebook.com/SumagangDave08" target="_blank">📘 Facebook</a>
            <a href="https://github.com/DaveDev1008" target="_blank">💻 GitHub</a>
          </div>
        </aside>

        {/* Main */}
        <main>
          <Routes>
            <Route
              path="/"
              element={
                <section>
                  <h2>About Me</h2>
                  <p>I am a frontend developer specializing in user-friendly, responsive, and visually appealing websites.</p>

                  {/* Education */}
                  <div className="education-container">
                    <h2>Education</h2>
                    <div className="education-item">
                      <h3>CNHS Senior High School</h3>
                      <p>Course: Electrical Installation & Maintenance</p>
                      <p>Year: 2022-2023</p>
                    </div>
                    <div className="education-item">
                      <h3>Cordova Public College</h3>
                      <p>Course: BS Information Technology</p>
                      <p>Year: 2026-2027</p>
                    </div>
                  </div>

                  {/* Link to FCFS */}
                  <Link to="/fcfs" className="view-fcfs-button" style={{
                    display: "inline-block",
                    marginTop: "20px",
                    padding: "10px 20px",
                    backgroundColor: "#8b5cf6",
                    color: "#fff",
                    borderRadius: "5px",
                    textDecoration: "none"
                  }}>
                    ➡ View FCFS Scheduling
                  </Link>
                </section>
              }
            />
            <Route path="/fcfs" element={<FCFSPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
