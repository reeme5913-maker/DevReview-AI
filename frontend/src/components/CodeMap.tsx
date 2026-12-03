import "./CodeMap.css";

type MapFinding = {
  level: "warning" | "error";
  line?: number;
};

function CodeMap({ code, findings }: { code: string; findings: MapFinding[] }) {
  const lines = code.split("\n");
  const rowHeight = 10;
  const maxLength = Math.max(...lines.map((l) => l.length), 1);
  const width = 320;
  const height = Math.max(lines.length * rowHeight, rowHeight);

  const levelOfLine = (lineNumber: number) => {
    const onLine = findings.filter((f) => f.line === lineNumber);
    if (onLine.some((f) => f.level === "error")) return "error";
    if (onLine.length > 0) return "warning";
    return "ok";
  };

  const colors = { ok: "#c7d2fe", warning: "#f59e0b", error: "#ef4444" };

  return (
    <div className="code-map">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height={Math.min(height, 260)}
        preserveAspectRatio="xMinYMin meet"
        role="img"
        aria-label="Code structure map"
      >
        {lines.map((line, i) => {
          const level = levelOfLine(i + 1);
          const barWidth = Math.max(
            (line.length / maxLength) * (width - 8),
            line.trim() ? 6 : 0,
          );
          const indent = (line.length - line.trimStart().length) * 2;

          return (
            <rect
              key={i}
              className="map-bar"
              x={4 + indent}
              y={i * rowHeight + 1}
              width={Math.max(barWidth - indent, 0)}
              height={rowHeight - 3}
              rx={2}
              fill={colors[level]}
              style={{ animationDelay: `${i * 25}ms` }}
            />
          );
        })}
      </svg>

      <div className="map-legend">
        <span>
          <i className="dot ok" /> Clean
        </span>
        <span>
          <i className="dot warning" /> Warning
        </span>
        <span>
          <i className="dot error" /> Critical
        </span>
      </div>
    </div>
  );
}

export default CodeMap;
