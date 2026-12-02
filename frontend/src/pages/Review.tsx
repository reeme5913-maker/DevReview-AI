import { Link, useLocation } from "react-router-dom";
import "./Review.css";
import CodeMap from "../components/CodeMap";
type Finding = {
  id: number;
  level: "warning" | "error";
  title: string;
  message: string;
  line?: number;
};

type ReviewResult = {
  score: number;
  findings: Finding[];
  refactoringSuggestions: string[];
  documentation: string;
  unitTestStubs: string;
};

type ReviewState = {
  title?: string;
  language?: string;
  code?: string;
  result?: ReviewResult;
};

const sampleCode = `function add(a: number, b: number) {
  var result = a + b
  return result
}

console.log(add(2, 3))`;

// Shown only when the page is opened directly, without running a review
const sampleResult: ReviewResult = {
  score: 88,
  findings: [
    {
      id: 1,
      level: "warning",
      title: "Use const or let instead of var",
      message:
        "var is function-scoped and can cause bugs. Prefer const or let.",
      line: 2,
    },
    {
      id: 2,
      level: "warning",
      title: "Remove console.log",
      message: "Debug logging should not be left in production code.",
      line: 5,
    },
  ],
  refactoringSuggestions: [
    "Replace var with const (or let if the value changes).",
    "Remove console.log calls or replace them with a proper logger.",
  ],
  documentation: "",
  unitTestStubs: "",
};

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
  const state = location.state as ReviewState | null;

  const title = state?.title || "sample.ts";
  const language = state?.language || "typescript";
  const code = state?.code || sampleCode;
  const result = state?.result || sampleResult;

  const flaggedLines = new Set(result.findings.map((f) => f.line));

  return (
    <div>
      <div className="review-header">
        <ScoreCircle value={result.score} />
        <div className="review-header-text">
          <h2>AI Audit: {title}</h2>
          <p>
            Language: {language} • {result.findings.length} findings
          </p>
        </div>
        <div className="review-actions">
          <Link to="/docs" state={{ title, result }} className="review-btn">
            View Docs
          </Link>
          <Link to="/tests" state={{ title, result }} className="review-btn">
            View Tests
          </Link>
        </div>
      </div>

      <div className="review-grid">
        <div className="review-panel">
          <h3>Source Code</h3>
          <pre className="code-block">
            {code.split("\n").map((line, i) => (
              <div
                key={i}
                className={
                  flaggedLines.has(i + 1) ? "code-line flagged" : "code-line"
                }
              >
                <span className="line-number">{i + 1}</span>
                <span>{line}</span>
              </div>
            ))}
          </pre>
        </div>

        <div className="review-side">
          <CodeMap code={code} findings={result.findings} />
          {result.findings.length === 0 && (
            <div className="no-issues">No issues found. Great job!</div>
          )}

          {result.findings.map((f) => (
            <div key={f.id} className={`finding ${f.level}`}>
              <p className="finding-tag">
                {f.level === "error" ? "Critical" : "Warning"}
                {f.line ? ` • Line ${f.line}` : ""}
              </p>
              <h4>{f.title}</h4>
              <p>{f.message}</p>
            </div>
          ))}

          {result.refactoringSuggestions.length > 0 && (
            <div className="finding fix">
              <p className="finding-tag">Recommended Refactoring</p>
              <ul className="fix-list">
                {result.refactoringSuggestions.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Review;
