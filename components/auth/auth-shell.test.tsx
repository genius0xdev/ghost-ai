import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { AuthShell } from "./auth-shell";

describe("AuthShell", () => {
  test("renders the Ghost AI brand and workspace copy", () => {
    render(<AuthShell>form content</AuthShell>);

    expect(screen.getByText("Ghost AI")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Collaborative system design, from prompt to technical spec."
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Design, refine, and document software architectures together in a shared workspace."
      )
    ).toBeInTheDocument();
  });

  test("renders the feature list in the overview aside", () => {
    render(<AuthShell>form content</AuthShell>);

    const overview = screen.getByRole("complementary", {
      name: "Ghost AI overview",
    });
    expect(overview).toHaveTextContent(
      "Map plain-English prompts onto a structured architecture graph"
    );
    expect(overview).toHaveTextContent(
      "Export persistent Markdown technical specifications from your graph"
    );
  });

  test("renders children inside the main form wrapper", () => {
    render(
      <AuthShell>
        <form aria-label="Sign in form">
          <button type="submit">Continue</button>
        </form>
      </AuthShell>
    );

    const main = screen.getByRole("main");
    const form = screen.getByRole("form", { name: "Sign in form" });
    expect(main).toContainElement(form);
    expect(
      screen.getByRole("button", { name: "Continue" })
    ).toBeInTheDocument();
  });
});
