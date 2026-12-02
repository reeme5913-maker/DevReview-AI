import { useState } from "react";
import type { ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import "./Upload.css";

function Upload() {
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("typescript");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const lineCount = code ? code.split("\n").length : 0;

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const text = await file.text();
    setCode(text);
    if (!title) setTitle(file.name);
    if (file.name.endsWith(".ts") || file.name.endsWith(".tsx"))
      setLanguage("typescript");
    else if (file.name.endsWith(".js") || file.name.endsWith(".jsx"))
      setLanguage("javascript");
    setError("");
  };

  const handleRun = async () => {
    if (!code.trim()) {
      setError("Please upload a file or paste some code first.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title || "Untitled snippet", code }),
      });
      const json = await response.json();

      if (!response.ok || !json.success) {
        setError(json.message || "Review failed. Please try again.");
        return;
      }

      navigate("/review", {
        state: {
          title: title || "Untitled snippet",
          language,
          code,
          result: json.data,
        },
      });
    } catch {
      setError("Could not reach the server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-page">
      <h2>Upload Code for AI Review</h2>
      <p className="upload-subtitle">
        Supports .js, .jsx, .ts and .tsx files, or paste your code directly.
      </p>

      <div className="upload-form-row">
        <div>
          <label htmlFor="title">Snippet Title</label>
          <input
            id="title"
            type="text"
            placeholder="e.g. auth-service.ts"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="language">Programming Language</label>
          <select
            id="language"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="typescript">TypeScript</option>
            <option value="javascript">JavaScript</option>
          </select>
        </div>
      </div>

      <label className="drop-zone" htmlFor="file-input">
        <p>
          <strong>Click to browse</strong> and choose a file
        </p>
        <span>.js, .jsx, .ts, .tsx</span>
        <input
          id="file-input"
          type="file"
          accept=".js,.jsx,.ts,.tsx"
          onChange={handleFile}
          hidden
        />
      </label>

      <div className="editor-head">
        <label htmlFor="code">Or paste code directly</label>
        <span>{lineCount} lines</span>
      </div>
      <textarea
        id="code"
        className="code-editor"
        placeholder="// paste your code here"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
      />

      {error && <p className="upload-error">{error}</p>}

      <div className="upload-actions">
        <button type="button" className="ghost-btn" onClick={() => setCode("")}>
          Clear
        </button>
        <button
          type="button"
          className="run-btn"
          onClick={handleRun}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "Run AI Code Review"}
        </button>
      </div>
    </div>
  );
}

export default Upload;
