"use client";

import * as React from "react";
import { EditorNavbar } from "@/components/editor/editor-navbar";
import { ProjectSidebar } from "@/components/editor/project-sidebar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/kit/dialog";
import { Layers, Sparkles } from "lucide-react";

export function EditorShell() {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [isTestDialogOpen, setIsTestDialogOpen] = React.useState(false);

  return (
    <div className="relative flex min-h-screen flex-col bg-base text-copy-primary overflow-hidden">
      {/* Fixed top editor navbar */}
      <EditorNavbar
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        centerContent={
          <span className="flex items-center gap-2 font-medium">
            <Sparkles className="h-4 w-4 text-brand" />
            <span>Ghost AI Workspace</span>
          </span>
        }
      />

      {/* Floating project sidebar */}
      <ProjectSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onNewProject={() => {
          setIsTestDialogOpen(true);
        }}
      />

      {/* Editor Canvas Area (not pushed when sidebar opens) */}
      <main className="relative flex flex-1 flex-col items-center justify-center p-6 text-center select-none">
        <div className="absolute inset-0 bg-[radial-gradient(var(--border-default)_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

        <div className="relative z-10 max-w-lg rounded-3xl border border-border-default bg-surface/80 p-8 backdrop-blur-md shadow-2xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-elevated border border-border-default mb-4 text-brand">
            <Layers className="h-7 w-7" />
          </div>
          <h1 className="font-heading text-xl font-semibold tracking-tight text-copy-primary">
            Editor Chrome Ready
          </h1>
          <p className="mt-2 text-sm text-copy-secondary">
            The navbar and floating project sidebar shell are operational. Use
            the top-left toggle or the button below to test the slide-over
            behavior.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="outline"
              onClick={() => setIsSidebarOpen((prev) => !prev)}
              className="hover:bg-elevated text-copy-primary"
            >
              {isSidebarOpen ? "Close Sidebar" : "Open Projects Sidebar"}
            </Button>

            {/* Dialog Pattern verification button */}
            <Dialog open={isTestDialogOpen} onOpenChange={setIsTestDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-brand text-bg-base hover:bg-brand/90 font-medium">
                  Test Dialog Pattern
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Dialog Pattern Verified</DialogTitle>
                  <DialogDescription>
                    This modal follows the specification in{" "}
                    <code className="text-brand">context/ui-context.md</code>{" "}
                    with{" "}
                    <code className="text-copy-primary font-mono text-xs">
                      rounded-3xl
                    </code>{" "}
                    border radius, dark elevated background, and backdrop blur.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-2 text-xs text-copy-muted">
                  Future chapters will use this exact foundation for creating,
                  renaming, and deleting projects.
                </div>
                <DialogFooter showCloseButton={false}>
                  <Button
                    variant="outline"
                    onClick={() => setIsTestDialogOpen(false)}
                    className="hover:bg-elevated text-copy-primary"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() => setIsTestDialogOpen(false)}
                    className="bg-brand text-bg-base hover:bg-brand/90 font-medium"
                  >
                    Confirm Action
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </main>
    </div>
  );
}
