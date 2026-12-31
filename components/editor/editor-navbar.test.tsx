import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import { EditorNavbar } from "./editor-navbar";

vi.mock("@clerk/nextjs", () => ({
  UserButton: () => <span data-testid="clerk-user-button" />,
}));

vi.mock("lucide-react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("lucide-react")>();
  return {
    ...actual,
    PanelLeftOpen: () => <span data-testid="panel-left-open-icon" />,
    PanelLeftClose: () => <span data-testid="panel-left-close-icon" />,
  };
});

describe("EditorNavbar", () => {
  test("calls the toggle callback when the sidebar button is clicked", async () => {
    const user = userEvent.setup();
    const onToggleSidebar = vi.fn();

    render(
      <EditorNavbar
        isSidebarOpen={false}
        onToggleSidebar={onToggleSidebar}
      />
    );

    expect(screen.getByTestId("panel-left-open-icon")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Open sidebar" }));

    expect(onToggleSidebar).toHaveBeenCalledOnce();
  });

  test("swaps the toggle label and icon when the sidebar is open", () => {
    render(<EditorNavbar isSidebarOpen onToggleSidebar={vi.fn()} />);

    expect(
      screen.getByRole("button", { name: "Close sidebar" })
    ).toBeInTheDocument();
    expect(screen.getByTestId("panel-left-close-icon")).toBeInTheDocument();
    expect(
      screen.queryByTestId("panel-left-open-icon")
    ).not.toBeInTheDocument();
  });

  test("renders center and right slots alongside the Clerk user button", () => {
    render(
      <EditorNavbar
        isSidebarOpen={false}
        onToggleSidebar={vi.fn()}
        centerContent={<span>Workspace title</span>}
        rightContent={<span>Extra action</span>}
      />
    );

    expect(screen.getByText("Workspace title")).toBeInTheDocument();
    expect(screen.getByText("Extra action")).toBeInTheDocument();
    expect(screen.getByTestId("clerk-user-button")).toBeInTheDocument();
  });
});
