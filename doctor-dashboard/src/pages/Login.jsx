import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    console.log(email, password);
    navigate("/dashboard");
  };

  return (
    <div className="doctor-shell doctor-login-shell">
      <div className="doctor-login-card">
        <div className="doctor-login-copy">
          <span className="doctor-badge">Doctor Access Portal</span>
          <h1>Stay ready for emergency consultations.</h1>
          <p>
            Review incoming ambulance requests, accept urgent calls, and guide
            the field team through a clean live interface.
          </p>
          <ul className="doctor-points">
            <li>Immediate incoming call alerts</li>
            <li>Live camera consultation with field crew</li>
            <li>Quick triage details before connecting</li>
          </ul>
        </div>

        <div className="doctor-form-card">
          <h2>Doctor Login</h2>
          <p>Enter your credentials to open the consultation dashboard.</p>
          <input
            className="doctor-input"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="doctor-input"
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="doctor-primary-button" onClick={handleLogin}>
            Enter Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
