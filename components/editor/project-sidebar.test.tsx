import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import { ProjectSidebar } from "./project-sidebar";

describe("ProjectSidebar", () => {
  test("marks the closed panel as inert", () => {
    render(<ProjectSidebar isOpen={false} onClose={vi.fn()} />);

    const sidebar = screen.getByRole("complementary", {
      name: "Projects Sidebar",
      hidden: true,
    });
    expect(sidebar).toHaveAttribute("inert");
  });

  test("does not mark the open panel as inert", () => {
    render(<ProjectSidebar isOpen onClose={vi.fn()} />);

    const sidebar = screen.getByRole("complementary", {
      name: "Projects Sidebar",
    });
    expect(sidebar).not.toHaveAttribute("inert");
  });

  test("closes when the scrim is clicked", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<ProjectSidebar isOpen onClose={onClose} />);

    const sidebar = screen.getByRole("complementary", {
      name: "Projects Sidebar",
    });
    const scrim = sidebar.previousElementSibling;
    expect(scrim).toBeInstanceOf(HTMLElement);

    await user.click(scrim as HTMLElement);
    expect(onClose).toHaveBeenCalledOnce();
  });

  test("closes when Escape is pressed while open", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<ProjectSidebar isOpen onClose={onClose} />);

    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledOnce();
  });

  test("ignores Escape while closed", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<ProjectSidebar isOpen={false} onClose={onClose} />);

    await user.keyboard("{Escape}");
    expect(onClose).not.toHaveBeenCalled();
  });

  test("renders the project tabs and switches content", async () => {
    const user = userEvent.setup();
    render(<ProjectSidebar isOpen onClose={vi.fn()} />);

    const myProjectsTab = screen.getByRole("tab", { name: "My Projects" });
    const sharedTab = screen.getByRole("tab", { name: "Shared" });

    expect(myProjectsTab).toHaveAttribute("aria-selected", "true");
    expect(sharedTab).toHaveAttribute("aria-selected", "false");
    expect(screen.getByText("No projects yet")).toBeInTheDocument();

    await user.click(sharedTab);

    expect(sharedTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("No shared projects")).toBeInTheDocument();
  });

  test("calls onNewProject when the new project button is clicked", async () => {
    const user = userEvent.setup();
    const onNewProject = vi.fn();
    render(
      <ProjectSidebar
        isOpen
        onClose={vi.fn()}
        onNewProject={onNewProject}
      />
    );

    await user.click(screen.getByRole("button", { name: /new project/i }));
    expect(onNewProject).toHaveBeenCalledOnce();
  });
});
