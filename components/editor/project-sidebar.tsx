"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/kit/tabs";
import { FolderKanban, Plus, Users, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNewProject?: () => void;
  className?: string;
}

export function ProjectSidebar({
  isOpen,
  onClose,
  onNewProject,
  className,
}: ProjectSidebarProps) {
  // Escape is the keyboard equivalent of the scrim click. The sidebar is a
  // non-modal panel, so there is no focus trap to borrow from a primitive.
  React.useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      {/* Backdrop scrim to allow easy dismissal without pushing content */}
      <div
        className={cn(
          "fixed inset-0 top-14 z-30 bg-scrim backdrop-blur-[1px] transition-opacity duration-200",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Floating Project Sidebar shell */}
      <aside
        aria-label="Projects Sidebar"
        // `pointer-events-none` only blocks the mouse; `inert` is what keeps
        // the offscreen panel out of the tab order and the a11y tree.
        inert={!isOpen}
        className={cn(
          "fixed left-0 top-14 bottom-0 z-40 flex w-80 flex-col border-r border-border-default bg-surface shadow-2xl transition-transform duration-200 ease-in-out",
          isOpen ? "translate-x-0" : "-translate-x-full pointer-events-none",
          className
        )}
      >
        {/* Header with title and close button */}
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-border-default px-4">
          <span className="font-heading text-sm font-semibold tracking-wide text-copy-primary">
            Projects
          </span>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            aria-label="Close projects sidebar"
            className="text-copy-muted hover:text-copy-primary hover:bg-elevated"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Tabs: My Projects and Shared */}
        <div className="flex flex-1 flex-col overflow-hidden p-3">
          <Tabs defaultValue="my-projects" className="flex flex-1 flex-col overflow-hidden">
            <TabsList className="grid w-full grid-cols-2 bg-base border border-border-default p-1 rounded-xl">
              <TabsTrigger value="my-projects" className="text-xs">
                My Projects
              </TabsTrigger>
              <TabsTrigger value="shared" className="text-xs">
                Shared
              </TabsTrigger>
            </TabsList>

            {/* My Projects empty state */}
            <TabsContent
              value="my-projects"
              className="flex flex-1 flex-col items-center justify-center p-6 text-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-elevated border border-border-default mb-3">
                <FolderKanban className="h-8 w-8 text-copy-muted" />
              </div>
              <p className="font-heading text-sm font-medium text-copy-primary">
                No projects yet
              </p>
              <p className="mt-1 text-xs text-copy-muted">
                Create your first system design project to begin architecting on the canvas.
              </p>
            </TabsContent>

            {/* Shared empty state */}
            <TabsContent
              value="shared"
              className="flex flex-1 flex-col items-center justify-center p-6 text-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-elevated border border-border-default mb-3">
                <Users className="h-8 w-8 text-copy-muted" />
              </div>
              <p className="font-heading text-sm font-medium text-copy-primary">
                No shared projects
              </p>
              <p className="mt-1 text-xs text-copy-muted">
                Projects shared with you by other collaborators will appear here.
              </p>
            </TabsContent>
          </Tabs>
        </div>

        {/* Full-width New Project button at bottom */}
        <div className="border-t border-border-default p-3 bg-surface">
          <Button
            onClick={onNewProject}
            className="w-full bg-brand text-bg-base hover:bg-brand/90 font-medium transition-colors"
          >
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        </div>
      </aside>
    </>
  );
}
