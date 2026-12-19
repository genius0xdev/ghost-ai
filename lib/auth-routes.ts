export interface AuthRouteConfig {
  signInUrl: string;
  signUpUrl: string;
}

export const EDITOR_HOME_PATH = "/editor";

function normalizePathname(pathname: string): string {
  const trimmed = pathname.trim();
  if (!trimmed || trimmed === "/") {
    return "/";
  }

  const withLeadingSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withLeadingSlash.replace(/\/+$/, "") || "/";
}

export function getAuthRoutes(
  env: Record<string, string | undefined> = process.env
): AuthRouteConfig {
  return {
    signInUrl: normalizePathname(
      env.NEXT_PUBLIC_CLERK_SIGN_IN_URL ?? "/sign-in"
    ),
    signUpUrl: normalizePathname(
      env.NEXT_PUBLIC_CLERK_SIGN_UP_URL ?? "/sign-up"
    ),
  };
}

function matchesAuthPath(pathname: string, authBasePath: string): boolean {
  if (authBasePath === "/") {
    return pathname === "/";
  }

  return (
    pathname === authBasePath || pathname.startsWith(`${authBasePath}/`)
  );
}

/**
 * Returns true only for routes allowed without an active Clerk session:
 * - `/` (which performs its own session-based redirect)
 * - the configured sign-in and sign-up routes and their nested Clerk sub-flows
 */
export function isPublicPathname(
  pathname: string,
  routes: AuthRouteConfig = getAuthRoutes()
): boolean {
  const normalized = normalizePathname(pathname);

  if (normalized === "/") {
    return true;
  }

  return (
    matchesAuthPath(normalized, routes.signInUrl) ||
    matchesAuthPath(normalized, routes.signUpUrl)
  );
}
