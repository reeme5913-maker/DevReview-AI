import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Tests from "./Tests";

const stubs = `describe('add', () => {
  it('works', () => {})
  it('handles invalid input', () => {})
})`;

const renderTests = (state?: object) =>
  render(
    <MemoryRouter initialEntries={[{ pathname: "/tests", state }]}>
      <Tests />
    </MemoryRouter>,
  );

describe("Tests page", () => {
  it("shows the generated test code", () => {
    renderTests({ title: "utils.js", result: { unitTestStubs: stubs } });
    expect(
      screen.getByText(/generated unit test suites: utils\.js/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/describe\('add'/)).toBeInTheDocument();
  });

  it("counts the generated test cases and functions", () => {
    renderTests({ title: "utils.js", result: { unitTestStubs: stubs } });
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();
  });

  it("has copy and export buttons", () => {
    renderTests();
    expect(
      screen.getByRole("button", { name: /copy code/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /export \.spec\.ts/i }),
    ).toBeInTheDocument();
  });
});
