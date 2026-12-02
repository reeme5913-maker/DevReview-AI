const RULES = [
  {
    test: (line) => /\bvar\s+/.test(line),
    level: "warning",
    title: "Use const or let instead of var",
    message: "var is function-scoped and can cause bugs. Prefer const or let.",
  },
  {
    test: (line) => /\bconsole\.log\(/.test(line),
    level: "warning",
    title: "Remove console.log",
    message: "Debug logging should not be left in production code.",
  },
  {
    test: (line) => /:\s*any\b/.test(line),
    level: "warning",
    title: "Avoid the any type",
    message: "Using any disables type checking. Use a specific type instead.",
  },
  {
    test: (line) => /(^|[^=!<>])==(?!=)/.test(line),
    level: "warning",
    title: "Use === instead of ==",
    message: "Strict equality avoids unexpected type coercion.",
  },
  {
    test: (line) => /\beval\(/.test(line),
    level: "error",
    title: "Do not use eval",
    message: "eval can execute arbitrary code and is a security risk.",
  },
  {
    test: (line) => line.length > 120,
    level: "warning",
    title: "Line is too long",
    message: "Keep lines under 120 characters for readability.",
  },
];

const SUGGESTIONS = {
  "Use const or let instead of var":
    "Replace var with const (or let if the value changes).",
  "Remove console.log":
    "Remove console.log calls or replace them with a proper logger.",
  "Avoid the any type": "Replace any with a specific type or an interface.",
  "Use === instead of ==": "Compare values with === and !== only.",
  "Do not use eval":
    "Remove eval and use safe alternatives such as JSON.parse or explicit functions.",
  "Line is too long": "Split long lines into smaller statements.",
};

function findFunctions(code) {
  const found = [];
  const declaration = /function\s+(\w+)\s*\(([^)]*)\)/g;
  const arrow =
    /(?:const|let|var)\s+(\w+)\s*=\s*(?:async\s*)?\(([^)]*)\)\s*(?::\s*[\w<>\[\]|]+\s*)?=>/g;

  for (const pattern of [declaration, arrow]) {
    let match;
    while ((match = pattern.exec(code)) !== null) {
      const params = match[2]
        .split(",")
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => {
          const [name, type] = p.split(":").map((s) => s.trim());
          return { name: name.replace(/[?=].*$/, ""), type: type || "unknown" };
        });
      found.push({ name: match[1], params });
    }
  }
  return found;
}

function buildDocumentation(title, functions) {
  if (functions.length === 0) {
    return `# Module: ${title}\n\nNo functions were detected in this snippet.`;
  }

  const sections = functions.map((fn) => {
    const rows = fn.params.length
      ? fn.params.map((p) => `| ${p.name} | ${p.type} | Yes | - |`).join("\n")
      : "| - | - | - | - |";
    return [
      `## Function: ${fn.name}`,
      "",
      "| Parameter | Type | Required | Description |",
      "|-----------|------|----------|-------------|",
      rows,
    ].join("\n");
  });

  return `# Module: ${title}\n\n${sections.join("\n\n")}`;
}

function buildTestStubs(title, functions) {
  if (functions.length === 0)
    return "// No functions detected, no test stubs generated.";

  const moduleName = title.replace(/\.[jt]sx?$/, "");
  const names = functions.map((f) => f.name).join(", ");
  const blocks = functions.map(
    (fn) =>
      `describe('${fn.name}', () => {\n` +
      `  it('should return the expected result for valid input', () => {\n    // TODO\n  })\n\n` +
      `  it('should handle invalid input', () => {\n    // TODO\n  })\n})`,
  );

  return `import { ${names} } from './${moduleName}'\n\n${blocks.join("\n\n")}`;
}

function analyzeCode(code, title = "snippet") {
  const lines = String(code || "").split("\n");
  const findings = [];

  lines.forEach((line, index) => {
    RULES.forEach((rule) => {
      if (rule.test(line)) {
        findings.push({
          id: findings.length + 1,
          level: rule.level,
          title: rule.title,
          message: rule.message,
          line: index + 1,
        });
      }
    });
  });

  const errors = findings.filter((f) => f.level === "error").length;
  const warnings = findings.filter((f) => f.level === "warning").length;
  const score = Math.max(0, 100 - errors * 15 - warnings * 5);

  const refactoringSuggestions = [
    ...new Set(findings.map((f) => SUGGESTIONS[f.title])),
  ];
  const functions = findFunctions(code);

  return {
    score,
    findings,
    refactoringSuggestions,
    documentation: buildDocumentation(title, functions),
    unitTestStubs: buildTestStubs(title, functions),
  };
}

module.exports = { analyzeCode };
