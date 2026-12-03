import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Review from "./Review";

const result = {
  score: 70,
  findings: [
    {
      id: 1,
      level: "warning" as const,
      title: "Use const or let instead of var",
      message: "Prefer const.",
      line: 1,
    },
    {
      id: 2,
      level: "error" as const,
      title: "Do not use eval",
      message: "eval is unsafe.",
      line: 2,
    },
  ],
  refactoringSuggestions: ["Replace var with const."],
  documentation: "",
  unitTestStubs: "",
};

const renderReview = (state?: object) =>
  render(
    <MemoryRouter initialEntries={[{ pathname: "/review", state }]}>
      <Review />
    </MemoryRouter>,
  );

describe("Review page", () => {
  it("shows the score and the title from the review result", () => {
    renderReview({
      title: "utils.js",
      language: "javascript",
      code: 'var a = 1\neval("x")',
      result,
    });
    expect(screen.getByText("70")).toBeInTheDocument();
    expect(screen.getByText(/ai audit: utils\.js/i)).toBeInTheDocument();
  });

  it("lists every finding with its level", () => {
    renderReview({ title: "utils.js", code: 'var a = 1\neval("x")', result });
    expect(
      screen.getByText("Use const or let instead of var"),
    ).toBeInTheDocument();
    expect(screen.getByText("Do not use eval")).toBeInTheDocument();
    expect(screen.getByText(/critical • line 2/i)).toBeInTheDocument();
  });

  it("shows the refactoring suggestions", () => {
    renderReview({ title: "utils.js", code: "var a = 1", result });
    expect(screen.getByText("Replace var with const.")).toBeInTheDocument();
  });

  it("shows a message when there are no findings", () => {
    renderReview({
      title: "clean.js",
      code: "const a = 1",
      result: {
        ...result,
        score: 100,
        findings: [],
        refactoringSuggestions: [],
      },
    });
    expect(screen.getByText(/no issues found/i)).toBeInTheDocument();
  });
});
