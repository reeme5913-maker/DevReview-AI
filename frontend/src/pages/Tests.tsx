import { useState } from "react";
import { useLocation } from "react-router-dom";
import "./Tests.css";

type TestsState = {
  title?: string;
  result?: { unitTestStubs: string };
};

// Shown only when the page is opened directly, without running a review
const sampleStubs = `import { add } from './sample'

describe('add', () => {
  it('should return the expected result for valid input', () => {
    // TODO
  })

  it('should handle invalid input', () => {
    // TODO
  })
})`;

function Tests() {
  const location = useLocation();
  const state = location.state as TestsState | null;

  const title = state?.title || "sample.ts";
  const stubs = state?.result?.unitTestStubs || sampleStubs;
  const [copied, setCopied] = useState(false);

  const testCount = (stubs.match(/\bit\(/g) || []).length;
  const suiteCount = (stubs.match(/\bdescribe\(/g) || []).length;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(stubs);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("Could not copy. Please copy the text manually.");
    }
  };

  const handleExport = () => {
    const blob = new Blob([stubs], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${title.replace(/\.[jt]sx?$/, "")}.spec.ts`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="tests-page">
      <div className="tests-header">
        <h2>Generated Unit Test Suites: {title}</h2>
        <div className="tests-actions">
          <button type="button" className="tests-btn" onClick={handleCopy}>
            {copied ? "Copied!" : "Copy Code"}
          </button>
          <button
            type="button"
            className="tests-btn primary"
            onClick={handleExport}
          >
            Export .spec.ts
          </button>
        </div>
      </div>

      <div className="tests-stats">
        <div className="tests-stat">
          <p className="tests-stat-value">{testCount}</p>
          <p className="tests-stat-label">Test Cases Generated</p>
        </div>
        <div className="tests-stat">
          <p className="tests-stat-value">{suiteCount}</p>
          <p className="tests-stat-label">Functions Covered</p>
        </div>
        <div className="tests-stat">
          <p className="tests-stat-value">Jest</p>
          <p className="tests-stat-label">Framework</p>
        </div>
      </div>

      <pre className="tests-code">{stubs}</pre>
    </div>
  );
}

export default Tests;
