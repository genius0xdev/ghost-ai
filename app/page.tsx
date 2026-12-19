import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { EDITOR_HOME_PATH, getAuthRoutes } from "@/lib/auth-routes";

async function RootAuthRedirect(): Promise<never> {
  const { isAuthenticated } = await auth();
  const { signInUrl } = getAuthRoutes();

  return redirect(isAuthenticated ? EDITOR_HOME_PATH : signInUrl);
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-base" />}>
      <RootAuthRedirect />
    </Suspense>
  );
}
