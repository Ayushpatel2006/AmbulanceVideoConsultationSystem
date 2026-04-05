import { useEffect, useState } from "react";
import { socket } from "./socket";
import { useNavigate, Routes, Route } from "react-router-dom";
import VideoCall from "./pages/VideoCall";
import "./App.css";

function Home() {
  const [status, setStatus] = useState("Standing by for the next emergency.");
  const navigate = useNavigate();

  useEffect(() => {
    socket.emit("join_role", "ambulance");

    socket.on("connect", () => {
      console.log("Connected:", socket.id);
    });

    socket.on("call_accepted", (data) => {
      setStatus("Doctor connected. Opening the live consultation room.");
      navigate(`/video?channel=${data.channelName}`);
    });

    socket.on("call_rejected", () => {
      setStatus("The doctor rejected this request.");
      alert("The doctor rejected the call.");
    });

    return () => {
      socket.off("call_accepted");
      socket.off("call_rejected");
    };
  }, [navigate]);

  const startCall = () => {
    const channel = "emergency_" + Date.now();

    socket.emit("call_request", {
      ambulanceId: "AMB001",
      patient: "Critical",
      channelName: channel,
    });

    setStatus("Emergency request sent. Waiting for the doctor to join.");
  };

  return (
    <div className="ambulance-shell">
      <section className="ambulance-hero">
        <div className="ambulance-hero__copy">
          <span className="ambulance-badge">Emergency Dispatch Console</span>
          <h1>Fast triage support for every critical response.</h1>
          <p>
            Start a secure video consultation, share the patient status, and
            connect the ambulance crew to the doctor in seconds.
          </p>

          <div className="ambulance-actions">
            <button className="primary-button" onClick={startCall}>
              Start Emergency Call
            </button>
            <div className="status-pill">{status}</div>
          </div>
        </div>

        <div className="ambulance-hero__panel">
          <div className="panel-glow"></div>
          <div className="stat-card">
            <span className="stat-card__label">Response Mode</span>
            <strong>Priority Care</strong>
            <p>Direct line to the on-call medical specialist.</p>
          </div>
          <div className="stat-grid">
            <div className="mini-card">
              <span>Ambulance ID</span>
              <strong>AMB001</strong>
            </div>
            <div className="mini-card">
              <span>Patient Status</span>
              <strong>Critical</strong>
            </div>
            <div className="mini-card">
              <span>Connection</span>
              <strong>Live Audio + Video</strong>
            </div>
            <div className="mini-card">
              <span>Workflow</span>
              <strong>Request, Connect, Consult</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="ambulance-features">
        <article className="feature-card">
          <h2>Rapid doctor handoff</h2>
          <p>
            Send a call request instantly and move from dispatch to live
            consultation without switching tools.
          </p>
        </article>
        <article className="feature-card">
          <h2>Field-ready visibility</h2>
          <p>
            Keep the video feed clear for the doctor while the ambulance team
            stays focused on patient care.
          </p>
        </article>
        <article className="feature-card">
          <h2>Clear communication</h2>
          <p>
            Built for urgent updates, quick assessment, and structured support
            during transport.
          </p>
        </article>
      </section>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/video" element={<VideoCall />} />
    </Routes>
  );
}

export default App;
