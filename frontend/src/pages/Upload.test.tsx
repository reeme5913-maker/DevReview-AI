import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Upload from "./Upload";

const renderUpload = () =>
  render(
    <MemoryRouter>
      <Upload />
    </MemoryRouter>,
  );

describe("Upload page", () => {
  it("renders the title and the run button", () => {
    renderUpload();
    expect(screen.getByText(/upload code for ai review/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /run ai code review/i }),
    ).toBeInTheDocument();
  });

  it("shows an error when running a review with no code", async () => {
    renderUpload();
    await userEvent.click(
      screen.getByRole("button", { name: /run ai code review/i }),
    );
    expect(
      screen.getByText(/please upload a file or paste some code first/i),
    ).toBeInTheDocument();
  });

  it("updates the line counter while typing", async () => {
    renderUpload();
    expect(screen.getByText("0 lines")).toBeInTheDocument();
    await userEvent.type(
      screen.getByLabelText(/or paste code directly/i),
      "a{Enter}b",
    );
    expect(screen.getByText("2 lines")).toBeInTheDocument();
  });

  it("clears the editor when Clear is clicked", async () => {
    renderUpload();
    const editor = screen.getByLabelText(/or paste code directly/i);
    await userEvent.type(editor, "hello");
    await userEvent.click(screen.getByRole("button", { name: /clear/i }));
    expect(editor).toHaveValue("");
  });
});
