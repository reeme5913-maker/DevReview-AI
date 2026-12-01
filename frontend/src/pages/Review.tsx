import { Link, useLocation } from "react-router-dom";
import "./Review.css";

type Finding = {
  id: number;
  level: "warning" | "error";
  title: string;
  message: string;
};

const sampleCode = `function add(a: number, b: number) {
  var result = a + b
  return result
}

console.log(add(2, 3))`;

// TODO: replace with the response of POST /api/snippets/:id/review
const findings: Finding[] = [
  {
    id: 1,
    level: "warning",
    title: "Use const instead of var",
    message: "var is function-scoped and can cause bugs. Prefer const or let.",
  },
  {
    id: 2,
    level: "error",
    title: "Missing input validation",
    message:
      "The function does not check that the arguments are valid numbers.",
  },
];

const suggestedFix = `function add(a: number, b: number): number {
  const result = a + b
  return result
}`;

const score = 88;

function ScoreCircle({ value }: { value: number }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <svg width="90" height="90" viewBox="0 0 90 90">
      <circle
        cx="45"
        cy="45"
        r={radius}
        fill="none"
        stroke="#e2e8f0"
        strokeWidth="8"
      />
      <circle
        cx="45"
        cy="45"
        r={radius}
        fill="none"
        stroke="#4f46e5"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform="rotate(-90 45 45)"
      />
      <text
        x="45"
        y="51"
        textAnchor="middle"
        fontSize="22"
        fontWeight="bold"
        fill="#0f172a"
      >
        {value}
      </text>
    </svg>
  );
}

function Review() {
  const location = useLocation();
  const state = location.state as {
    title?: string;
    language?: string;
    code?: string;
  } | null;

  const title = state?.title || "sample.ts";
  const language = state?.language || "typescript";
  const code = state?.code || sampleCode;

  return (
    <div>
      <div className="review-header">
        <ScoreCircle value={score} />
        <div className="review-header-text">
          <h2>AI Audit: {title}</h2>
          <p>
            Language: {language} • {findings.length} findings
          </p>
        </div>
        <div className="review-actions">
          <Link to="/docs" className="review-btn">
            View Docs
          </Link>
          <Link to="/tests" className="review-btn">
            View Tests
          </Link>
        </div>
      </div>

      <div className="review-grid">
        <div className="review-panel">
          <h3>Source Code</h3>
          <pre className="code-block">
            {code.split("\n").map((line, i) => (
              <div key={i} className="code-line">
                <span className="line-number">{i + 1}</span>
                <span>{line}</span>
              </div>
            ))}
          </pre>
        </div>

        <div className="review-side">
          {findings.map((f) => (
            <div key={f.id} className={`finding ${f.level}`}>
              <p className="finding-tag">
                {f.level === "error" ? "Critical" : "Warning"}
              </p>
              <h4>{f.title}</h4>
              <p>{f.message}</p>
            </div>
          ))}

          <div className="finding fix">
            <p className="finding-tag">Recommended Refactored Code</p>
            <pre className="fix-code">{suggestedFix}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Review;
