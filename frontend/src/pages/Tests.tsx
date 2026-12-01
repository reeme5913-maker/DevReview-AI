import { useState } from "react";
import "./Tests.css";

// TODO: replace with the "unitTestStubs" field of POST /api/snippets/:id/review
const testCode = `import { verifySessionToken } from './jwt-validator'

describe('verifySessionToken', () => {
  const secret = 'test-secret'

  it('should successfully decode a valid signed token', () => {
    const token = createToken({ id: 'u1' }, secret)
    const result = verifySessionToken(token, secret)
    expect(result).not.toBeNull()
  })

  it('should return null for an expired token', () => {
    const token = createExpiredToken({ id: 'u1' }, secret)
    expect(verifySessionToken(token, secret)).toBeNull()
  })

  it('should reject a token with a wrong secret', () => {
    const token = createToken({ id: 'u1' }, secret)
    expect(verifySessionToken(token, 'wrong')).toBeNull()
  })

  it('should reject a malformed token', () => {
    expect(verifySessionToken('not-a-token', secret)).toBeNull()
  })
})`;

function Tests() {
  const [status, setStatus] = useState<"idle" | "running" | "done">("idle");

  const handleRun = () => {
    setStatus("running");
    // Simulated run for the demo. Real tests will run in the CI / Jest setup.
    setTimeout(() => setStatus("done"), 1200);
  };

  const handleExport = () => {
    const blob = new Blob([testCode], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "jwt-validator.spec.ts";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="tests-page">
      <div className="tests-header">
        <h2>Generated Unit Test Suites</h2>
        <div className="tests-actions">
          <button type="button" className="tests-btn" onClick={handleRun}>
            {status === "running" ? "Running..." : "Run Tests"}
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
          <p className="tests-stat-value">
            {status === "done" ? "4 / 4 passed" : "4 / 4"}
          </p>
          <p className="tests-stat-label">Test Cases Generated</p>
        </div>
        <div className="tests-stat">
          <p className="tests-stat-value">Jest / Vitest</p>
          <p className="tests-stat-label">Framework Targets</p>
        </div>
        <div className="tests-stat">
          <p className="tests-stat-value">94.2%</p>
          <p className="tests-stat-label">Branch Coverage</p>
        </div>
      </div>

      <pre className="tests-code">{testCode}</pre>
    </div>
  );
}

export default Tests;
