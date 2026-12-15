"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { cn } from "@/lib/utils";

export interface EditorNavbarProps {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  centerContent?: React.ReactNode;
  rightContent?: React.ReactNode;
  className?: string;
}

export function EditorNavbar({
  isSidebarOpen,
  onToggleSidebar,
  centerContent,
  rightContent,
  className,
}: EditorNavbarProps) {
  return (
    <header
      className={cn(
        "flex h-14 w-full items-center justify-between border-b border-border-default bg-surface px-4 text-copy-primary",
        className
      )}
    >
      {/* Left section: Sidebar toggle */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onToggleSidebar}
          aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
          className="text-copy-secondary hover:text-copy-primary hover:bg-elevated"
        >
          {isSidebarOpen ? (
            <PanelLeftClose className="h-4 w-4" />
          ) : (
            <PanelLeftOpen className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Center section: Project title / breadcrumb placeholder */}
      <div className="flex items-center justify-center font-heading text-sm text-copy-secondary">
        {centerContent}
      </div>

      {/* Right section: Reserved for UserButton & future actions */}
      <div className="flex items-center gap-2">
        {rightContent}
      </div>
    </header>
  );
}
