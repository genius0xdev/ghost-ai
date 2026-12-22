import type { Metadata } from "next";
import { Suspense } from "react";
import { SignUp } from "@clerk/nextjs";
import { AuthShell } from "@/components/auth/auth-shell";
import { clerkAuthAppearance } from "@/lib/clerk-appearance";

export const metadata: Metadata = {
  title: "Sign up — Ghost AI",
};

function AuthFormSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading sign-up form"
      className="h-96 w-full max-w-[26rem] rounded-2xl border border-border-default bg-surface animate-pulse"
    />
  );
}

export default function SignUpPage() {
  return (
    <AuthShell>
      <Suspense fallback={<AuthFormSkeleton />}>
        <SignUp appearance={clerkAuthAppearance} />
      </Suspense>
    </AuthShell>
  );
}
