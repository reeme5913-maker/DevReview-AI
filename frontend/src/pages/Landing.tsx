import { Link } from "react-router-dom";
import "./Landing.css";

const steps = [
  {
    number: "Step 1",
    title: "Upload or Paste Code",
    text: "Submit your JS/TS code snippets directly via our interface or file upload.",
  },
  {
    number: "Step 2",
    title: "AI Deep Inspection",
    text: "Our AI model audits syntax, style patterns, and security problems.",
  },
  {
    number: "Step 3",
    title: "Generate Docs & Tests",
    text: "Get refactoring suggestions, documentation, and unit test stubs instantly.",
  },
];

const capabilities = [
  {
    title: "Security & Bug Vulnerability",
    text: "Detect unsafe patterns, missing validation, and potential bugs early.",
  },
  {
    title: "Automated Refactoring",
    text: "Receive cleaner, safer versions of your code with clear explanations.",
  },
  {
    title: "Instant Test Suites",
    text: "Generate Jest unit test stubs for your functions in one click.",
  },
];

function Landing() {
  return (
    <div className="landing">
      <section className="hero">
        <span className="hero-tag">
          Powered by Smart AI & Best Code Analysis
        </span>
        <h1>Elevate Your Code Quality with AI-Driven Precision</h1>
        <p>
          Upload your JavaScript and TypeScript code for style validation,
          hidden bugs, and security risks. Automatically generate functional
          documentation and unit tests.
        </p>
        <div className="hero-buttons">
          <Link to="/upload" className="hero-btn primary">
            Start Free Code Review
          </Link>
          <Link to="/login" className="hero-btn">
            Connect with GitHub
          </Link>
        </div>
      </section>

      <section className="how-section">
        <h2>How DevReview AI Works</h2>
        <p className="section-sub">
          From code snippet to production-ready code in three simple steps.
        </p>
        <div className="steps-grid">
          {steps.map((s) => (
            <div key={s.number} className="step-card">
              <span className="step-number">{s.number}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="capabilities">
        <h2>Key Platform Capabilities</h2>
        <div className="cap-grid">
          {capabilities.map((c) => (
            <div key={c.title} className="cap-card">
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <div>
          <h2>Ready to ship cleaner, safer code?</h2>
          <p>Join your engineering team on DevReview AI today.</p>
        </div>
        <Link to="/login" className="hero-btn primary">
          Create Free Developer Account
        </Link>
      </section>
    </div>
  );
}

export default Landing;
