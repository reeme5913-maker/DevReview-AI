import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Dashboard from "./Dashboard";

const renderDashboard = () =>
  render(
    <MemoryRouter>
      <Dashboard />
    </MemoryRouter>,
  );

describe("Dashboard page", () => {
  it("shows the welcome banner", () => {
    renderDashboard();
    expect(screen.getByText(/welcome back/i)).toBeInTheDocument();
  });

  it("shows the summary statistics", () => {
    renderDashboard();
    expect(screen.getByText("Total Code Reviews")).toBeInTheDocument();
    expect(screen.getByText("Avg. Quality Score")).toBeInTheDocument();
  });

  it("lists the recent code reviews", () => {
    renderDashboard();
    expect(screen.getByText("auth-service.ts")).toBeInTheDocument();
    expect(screen.getByText("payment-gateway.js")).toBeInTheDocument();
  });

  it("has a link to the upload page", () => {
    renderDashboard();
    expect(
      screen.getByRole("link", { name: /upload new code/i }),
    ).toHaveAttribute("href", "/upload");
  });
});
