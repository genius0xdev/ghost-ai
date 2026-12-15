"use client";

import * as React from "react";
import { XIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogClose,
  DialogHeader,
  DialogDescription as UiDialogDescription,
  DialogFooter as UiDialogFooter,
  DialogTitle as UiDialogTitle,
  DialogContent as UiDialogContent,
} from "@/components/ui/dialog";

function DialogContent({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof UiDialogContent>, "showCloseButton">) {
  return (
    <UiDialogContent
      showCloseButton={false}
      className={cn(
        // radius + surface per ui-context.md (modal = rounded-3xl, bg-elevated)
        "rounded-3xl border border-border-default bg-popover/80 p-6 shadow-2xl backdrop-blur-sm sm:max-w-md",
        // shadcn ships ring-1 ring-foreground/10; a ring + border would double up
        "ring-0",
        className
      )}
      {...props}
    >
      {children}
      <DialogClose asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          className="absolute top-4 right-4 text-copy-muted hover:text-copy-primary hover:bg-surface dark:hover:bg-surface"
        >
          <XIcon className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </Button>
      </DialogClose>
    </UiDialogContent>
  );
}

function DialogFooter({
  className,
  showCloseButton = false,
  ...props
}: React.ComponentProps<typeof UiDialogFooter>) {
  return (
    <UiDialogFooter
      showCloseButton={showCloseButton}
      className={cn(
        // negative margins must match DialogContent's p-6
        "-mx-6 -mb-6 rounded-b-3xl border-t border-border-default bg-muted/30 p-6",
        className
      )}
      {...props}
    />
  );
}

function DialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof UiDialogTitle>) {
  return (
    <UiDialogTitle
      className={cn("text-lg font-semibold text-copy-primary", className)}
      {...props}
    />
  );
}

function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof UiDialogDescription>) {
  return (
    <UiDialogDescription
      className={cn("text-copy-secondary", className)}
      {...props}
    />
  );
}

export {
  Dialog,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
};
