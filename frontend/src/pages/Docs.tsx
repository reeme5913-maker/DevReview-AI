import { useState } from "react";
import { useLocation } from "react-router-dom";
import "./Docs.css";

type DocsState = {
  title?: string;
  result?: { documentation: string };
};

// Shown only when the page is opened directly, without running a review
const sampleDoc = `# Module: sample.ts

## Function: add

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| a | number | Yes | - |
| b | number | Yes | - |`;

function Docs() {
  const location = useLocation();
  const state = location.state as DocsState | null;

  const title = state?.title || "sample.ts";
  const markdown = state?.result?.documentation || sampleDoc;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("Could not copy. Please copy the text manually.");
    }
  };

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: "text/markdown" });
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
        <h2>Automated Documentation: {title}</h2>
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
        <span className="docs-tag">Markdown</span>
      </div>

      <div className="docs-card">
        <pre className="docs-markdown">{markdown}</pre>
      </div>
    </div>
  );
}

export default Docs;
