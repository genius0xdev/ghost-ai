"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import {
  Tabs,
  TabsList,
  TabsContent,
  TabsTrigger as UiTabsTrigger,
} from "@/components/ui/tabs";

/**
 * Every `dark:` duplicate below is required, not redundant.
 *
 * `app/layout.tsx` puts class="dark" on <html>, and shadcn's pristine trigger
 * ships dark:text-muted-foreground / dark:data-active:bg-input/30. Those are a
 * different tailwind-merge variant key than the plain utility, so both survive
 * and the `dark:` one wins by source order. To override them we must restate
 * the value with the same `dark:` prefix.
 */
const TRIGGER_CLASSES = [
  "text-copy-muted dark:text-copy-muted",
  "hover:text-copy-secondary dark:hover:text-copy-secondary",
  "data-active:bg-elevated dark:data-active:bg-elevated",
  "data-active:text-copy-primary dark:data-active:text-copy-primary",
  "data-active:border-border-subtle dark:data-active:border-border-subtle",
  "data-active:shadow-sm data-active:font-semibold",
  "after:bg-brand",
  "focus-visible:ring-2 focus-visible:ring-brand",
  "focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
  "focus-visible:outline-none",
].join(" ");

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof UiTabsTrigger>) {
  return <UiTabsTrigger className={cn(TRIGGER_CLASSES, className)} {...props} />;
}

export { Tabs, TabsList, TabsContent, TabsTrigger };
