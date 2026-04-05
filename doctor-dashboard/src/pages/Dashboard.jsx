import { useEffect, useState } from "react";
import { socket } from "../socket";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Dashboard() {
  const [call, setCall] = useState(null);
  const [ambulanceLocation, setAmbulanceLocation] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    socket.emit("join_role", "doctor");

    socket.on("connect", () => {
      console.log("Doctor connected:", socket.id);
    });

    socket.on("incoming_call", (data) => {
      console.log("Incoming Call:", data);
      setCall(data);
    });

    socket.on("receive_location", (data) => {
      setAmbulanceLocation(data);
    });

    return () => {
      socket.off("incoming_call");
      socket.off("receive_location");
    };
  }, []);

  const acceptCall = () => {
    socket.emit("call_accepted", {
      socketId: call.socketId,
      channelName: call.channelName,
    });

    navigate(`/video?channel=${call.channelName}`);
  };

  const rejectCall = () => {
    socket.emit("call_rejected", {
      socketId: call.socketId,
    });

    setCall(null);
  };

  return (
    <div className="doctor-shell">
      <section className="doctor-hero">
        <div className="doctor-hero__copy">
          <span className="doctor-badge">On-Call Consultation Desk</span>
          <h1>Emergency support, organized for fast medical decisions.</h1>
          <p>
            Watch active requests, prepare for incoming ambulance calls, and
            connect to the field team without leaving the dashboard.
          </p>
        </div>

        <div className="doctor-summary-card">
          <div className="summary-row">
            <span>System Status</span>
            <strong>Ready</strong>
          </div>
          <div className="summary-row">
            <span>Incoming Calls</span>
            <strong>{call ? "1 active request" : "Waiting"}</strong>
          </div>
          <div className="summary-row">
            <span>Audio/Video</span>
            <strong>Live consultation enabled</strong>
          </div>
        </div>
      </section>

      <section className="doctor-grid">
        <article className="doctor-panel">
          <h2>Emergency Queue</h2>
          {!call && (
            <p className="doctor-muted">
              Waiting for emergency calls. The next request will appear here
              instantly.
            </p>
          )}

          {call && (
            <div className="incoming-call-card">
              <h3>Emergency Call Incoming</h3>
              <div className="detail-line">
                <span>Ambulance ID</span>
                <strong>{call.ambulanceId}</strong>
              </div>
              <div className="detail-line">
                <span>Patient Condition</span>
                <strong>{call.patient}</strong>
              </div>
              <div className="detail-line">
                <span>Channel</span>
                <strong>{call.channelName}</strong>
              </div>

              {ambulanceLocation && (
                <div className="detail-line">
                  <span>Location</span>
                  <strong>
                    {ambulanceLocation.lat}, {ambulanceLocation.lng}
                  </strong>
                </div>
              )}

              <div className="doctor-actions">
                <button className="doctor-primary-button" onClick={acceptCall}>
                  Accept Call
                </button>
                <button className="doctor-secondary-button" onClick={rejectCall}>
                  Reject
                </button>
              </div>
            </div>
          )}
        </article>

        <article className="doctor-panel">
          <h2>Consultation Notes</h2>
          <div className="doctor-note-list">
            <div className="doctor-note">
              <strong>Camera framing</strong>
              <p>Ask the ambulance crew to keep the patient and vital area visible.</p>
            </div>
            <div className="doctor-note">
              <strong>Voice clarity</strong>
              <p>Use headphones when possible for cleaner two-way communication.</p>
            </div>
            <div className="doctor-note">
              <strong>Fast coordination</strong>
              <p>Accept the call first, then continue guidance inside the live room.</p>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}

export default Dashboard;
