import { useState } from "react";
import type { ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import "./Upload.css";

function Upload() {
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("typescript");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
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

  const handleRun = () => {
    if (!code.trim()) {
      setError("Please upload a file or paste some code first.");
      return;
    }
    setError("");
    // TODO: replace with POST /api/snippets then POST /api/snippets/:id/review when the backend is ready
    navigate("/review", {
      state: { title: title || "Untitled snippet", language, code },
    });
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
        <button type="button" className="run-btn" onClick={handleRun}>
          Run AI Code Review
        </button>
      </div>
    </div>
  );
}

export default Upload;
