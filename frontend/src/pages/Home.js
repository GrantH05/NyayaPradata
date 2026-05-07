import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <Navbar />

      <div className="hero">
        <div className="overlay">
          <h1>NyayaPradata</h1>

          <p>
            AI-Powered Court Judgment Intelligence & Compliance Tracker
            for Karnataka CCMS.
          </p>

          <Link to="/login">
            <button className="primary-btn">
              Sign In
            </button>
          </Link>
        </div>
      </div>

      <div className="section">
        <h2>The Problem</h2>

        <p>
          Karnataka's Court Case Monitoring System automatically
          fetches High Court judgments, but legal officers still
          manually read massive judgments to identify directives.
          Deadlines are missed and compliance tracking is fragmented.
        </p>
      </div>

      <div className="section">
        <h2>Our Solution</h2>

        <div className="grid">
          <div className="card">
            <h3>Extract</h3>
            <p>AI extracts binding directives from judgments.</p>
          </div>

          <div className="card">
            <h3>Generate Action Plan</h3>
            <p>
              Structured compliance workflow with deadlines.
            </p>
          </div>

          <div className="card">
            <h3>Human Verification</h3>
            <p>
              Officers approve or reject directives.
            </p>
          </div>

          <div className="card">
            <h3>Trusted Dashboard</h3>
            <p>
              Department-wise compliance tracking dashboard.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
