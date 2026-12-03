import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Landing from "./Landing";

const renderLanding = () =>
  render(
    <MemoryRouter>
      <Landing />
    </MemoryRouter>,
  );

describe("Landing page", () => {
  it("shows the main headline", () => {
    renderLanding();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /elevate your code quality/i,
    );
  });

  it("shows the three steps of how it works", () => {
    renderLanding();
    expect(screen.getByText("Upload or Paste Code")).toBeInTheDocument();
    expect(screen.getByText("AI Deep Inspection")).toBeInTheDocument();
    expect(screen.getByText("Generate Docs & Tests")).toBeInTheDocument();
  });

  it("links the main button to the upload page", () => {
    renderLanding();
    expect(
      screen.getByRole("link", { name: /start free code review/i }),
    ).toHaveAttribute("href", "/upload");
  });
});
