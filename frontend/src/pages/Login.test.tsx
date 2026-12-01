import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Login from "./Login";

const renderLogin = () =>
  render(
    <MemoryRouter>
      <Login />
    </MemoryRouter>,
  );

describe("Login page", () => {
  it("renders the email and password fields", () => {
    renderLogin();
    expect(screen.getByLabelText(/work email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  });

  it("shows an error when the form is submitted empty", async () => {
    renderLogin();
    await userEvent.click(
      screen.getByRole("button", { name: /sign in to dashboard/i }),
    );
    expect(
      screen.getByText(/please enter your email and password/i),
    ).toBeInTheDocument();
  });

  it("does not show an error before submitting", () => {
    renderLogin();
    expect(
      screen.queryByText(/please enter your email and password/i),
    ).not.toBeInTheDocument();
  });
});
