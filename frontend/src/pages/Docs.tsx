import { useState } from "react";
import "./Docs.css";

const moduleName = "jwt-validator.ts";
const description =
  "This module provides signature verification and claims validation for bearer tokens.";

// TODO: replace with the "documentation" field of POST /api/snippets/:id/review
const params = [
  {
    name: "token",
    type: "string",
    required: "Yes",
    description:
      "Raw JWT bearer string extracted from the authorization header.",
  },
  {
    name: "secretKey",
    type: "string",
    required: "Yes",
    description: "Symmetric key used to verify the token signature.",
  },
];

const returns =
  "UserPayload | null - the decoded user claims if the token is valid, otherwise null.";

const buildMarkdown = () => {
  const rows = params
    .map((p) => `| ${p.name} | ${p.type} | ${p.required} | ${p.description} |`)
    .join("\n");

  return [
    `# Module: ${moduleName}`,
    "",
    description,
    "",
    "## Function: verifySessionToken",
    "",
    "| Parameter | Type | Required | Description |",
    "|-----------|------|----------|-------------|",
    rows,
    "",
    `**Returns:** ${returns}`,
  ].join("\n");
};

function Docs() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildMarkdown());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("Could not copy. Please copy the text manually.");
    }
  };

  const handleDownload = () => {
    const blob = new Blob([buildMarkdown()], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "documentation.md";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="docs-page">
      <div className="docs-header">
        <h2>Automated Documentation Generator</h2>
        <div className="docs-actions">
          <button type="button" className="docs-btn" onClick={handleCopy}>
            {copied ? "Copied!" : "Copy Markdown"}
          </button>
          <button
            type="button"
            className="docs-btn primary"
            onClick={handleDownload}
          >
            Download .md
          </button>
        </div>
      </div>

      <div className="docs-tags">
        <span className="docs-tag">Markdown Overview</span>
        <span className="docs-tag">JSDoc Comments</span>
        <span className="docs-tag">OpenAPI Spec</span>
      </div>

      <div className="docs-card">
        <h3>Module: {moduleName}</h3>
        <p>{description}</p>

        <h4>Function: verifySessionToken</h4>
        <table className="docs-table">
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Type</th>
              <th>Required</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {params.map((p) => (
              <tr key={p.name}>
                <td>
                  <code>{p.name}</code>
                </td>
                <td>{p.type}</td>
                <td>{p.required}</td>
                <td>{p.description}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="docs-returns">
          <strong>Returns:</strong> {returns}
        </p>
      </div>
    </div>
  );
}

export default Docs;
