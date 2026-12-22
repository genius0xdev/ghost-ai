import type { ReactNode } from "react";
import { Check, Sparkles } from "lucide-react";

const WORKSPACE_FEATURES = [
  "Map plain-English prompts onto a structured architecture graph",
  "Collaborate live on nodes, edges, and presence in real time",
  "Import curated starter system design templates at any stage",
  "Export persistent Markdown technical specifications from your graph",
] as const;

export interface AuthShellProps {
  children: ReactNode;
}

export function AuthShell({ children }: AuthShellProps) {
  return (
    <div className="min-h-dvh w-full bg-base text-copy-primary lg:grid lg:grid-cols-2">
      <aside
        aria-label="Ghost AI overview"
        className="hidden lg:flex lg:flex-col lg:justify-center lg:border-r lg:border-border-default lg:bg-surface lg:px-12 xl:px-16"
      >
        <div className="mx-auto flex w-full max-w-md flex-col gap-8">
          <div className="inline-flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-border-default bg-elevated text-brand">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="font-heading text-sm font-semibold tracking-tight text-copy-primary">
              Ghost AI
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-heading text-xl font-semibold tracking-tight text-copy-primary">
              Collaborative system design, from prompt to technical spec.
            </p>
            <p className="text-sm leading-relaxed text-copy-secondary">
              Design, refine, and document software architectures together in a
              shared workspace.
            </p>
          </div>

          <ul className="flex flex-col gap-4 border-t border-border-default pt-6 text-sm text-copy-secondary">
            {WORKSPACE_FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <main className="flex min-h-dvh items-center justify-center bg-base px-4 py-12 sm:px-6 lg:px-12">
        {children}
      </main>
    </div>
  );
}
