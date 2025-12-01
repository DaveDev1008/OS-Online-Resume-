import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./app.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/fcfs" element={<FCFSPage />} />
      </Routes>
    </Router>
  );
}

const defaultProcesses = [
  { id: "P1", arrivalTime: 0, burstTime: 5 },
  { id: "P2", arrivalTime: 2, burstTime: 3 },
  { id: "P3", arrivalTime: 6, burstTime: 2 },
  { id: "P4", arrivalTime: 7, burstTime: 3 },
];

export default function FCFSPage() {
  const navigate = useNavigate();
  const [processes, setProcesses] = useState(defaultProcesses);
  const [ganttChartData, setGanttChartData] = useState([]);

  const handleInputChange = (index, field, value) => {
    const updatedProcesses = [...processes];
    updatedProcesses[index][field] = Number(value);
    setProcesses(updatedProcesses);
  };

  useEffect(() => {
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

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1); 
    } else {
      navigate("/"); 
    }
  };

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

        {/* Smart Back Button */}
        <button
          onClick={handleBack}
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
