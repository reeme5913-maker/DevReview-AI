import { Link } from "react-router-dom";
import "./Dashboard.css";

const stats = [
  { label: "Total Code Reviews", value: "128" },
  { label: "Avg. Quality Score", value: "91.4/100" },
  { label: "Issues Resolved", value: "34" },
  { label: "TypeScript Strict Pass", value: "100%" },
];

const reviews = [
  {
    file: "auth-service.ts",
    language: "TypeScript",
    score: "94/100",
    status: "Clean",
  },
  {
    file: "payment-gateway.js",
    language: "JavaScript",
    score: "78/100",
    status: "3 Warnings",
  },
  {
    file: "graphql-resolvers.ts",
    language: "TypeScript",
    score: "89/100",
    status: "Clean",
  },
];

const insights = [
  { label: "Code Style & Conventions", percent: 88, color: "#22c55e" },
  { label: "Security & Sanitization", percent: 72, color: "#4f46e5" },
  { label: "Test Coverage Potential", percent: 61, color: "#f59e0b" },
];

function Dashboard() {
  return (
    <div>
      <div className="welcome-banner">
        <div>
          <h2>Welcome back, Reem 👋</h2>
          <p>You have new AI code reviews waiting for you this week.</p>
        </div>
        <div className="banner-actions">
          <Link to="/upload" className="banner-btn primary">
            Upload New Code
          </Link>
          <Link to="/projects" className="banner-btn">
            All Projects
          </Link>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((s) => (
          <div key={s.label} className="stat-card">
            <p className="stat-value">{s.value}</p>
            <p className="stat-label">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="dash-grid">
        <div className="panel">
          <h3>Recent Code Reviews</h3>
          <table className="reviews-table">
            <thead>
              <tr>
                <th>File / Snippet</th>
                <th>Language</th>
                <th>Score</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((r) => (
                <tr key={r.file}>
                  <td>{r.file}</td>
                  <td>{r.language}</td>
                  <td>{r.score}</td>
                  <td>
                    <span
                      className={
                        r.status === "Clean" ? "badge green" : "badge orange"
                      }
                    >
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="panel">
          <h3>AI Insights & Findings</h3>
          {insights.map((i) => (
            <div key={i.label} className="insight">
              <div className="insight-head">
                <span>{i.label}</span>
                <span>{i.percent}%</span>
              </div>
              <div className="bar">
                <div
                  className="bar-fill"
                  style={{ width: `${i.percent}%`, background: i.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
