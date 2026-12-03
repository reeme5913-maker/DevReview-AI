import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Docs from "./Docs";

const renderDocs = (state?: object) =>
  render(
    <MemoryRouter initialEntries={[{ pathname: "/docs", state }]}>
      <Docs />
    </MemoryRouter>,
  );

describe("Docs page", () => {
  it("shows the generated documentation from the review result", () => {
    renderDocs({
      title: "utils.js",
      result: { documentation: "# Module: utils.js" },
    });
    expect(
      screen.getByText(/automated documentation: utils\.js/i),
    ).toBeInTheDocument();
    expect(screen.getByText("# Module: utils.js")).toBeInTheDocument();
  });

  it("has copy and download buttons", () => {
    renderDocs();
    expect(
      screen.getByRole("button", { name: /copy markdown/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /download \.md/i }),
    ).toBeInTheDocument();
  });

  it("shows sample documentation when opened directly", () => {
    renderDocs();
    expect(screen.getByText(/module: sample\.ts/i)).toBeInTheDocument();
  });
});
