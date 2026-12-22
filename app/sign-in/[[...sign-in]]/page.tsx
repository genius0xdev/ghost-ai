import type { Metadata } from "next";
import { Suspense } from "react";
import { SignIn } from "@clerk/nextjs";
import { AuthShell } from "@/components/auth/auth-shell";
import { clerkAuthAppearance } from "@/lib/clerk-appearance";

export const metadata: Metadata = {
  title: "Sign in — Ghost AI",
};

function AuthFormSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading sign-in form"
      className="h-96 w-full max-w-[26rem] rounded-2xl border border-border-default bg-surface animate-pulse"
    />
  );
}

export default function SignInPage() {
  return (
    <AuthShell>
      <Suspense fallback={<AuthFormSkeleton />}>
        <SignIn appearance={clerkAuthAppearance} />
      </Suspense>
    </AuthShell>
  );
}
