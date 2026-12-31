import { describe, expect, test } from "vitest";
import {
  EDITOR_HOME_PATH,
  getAuthRoutes,
  isPublicPathname,
} from "./auth-routes";

const defaultRoutes = getAuthRoutes({});

describe("getAuthRoutes", () => {
  test("uses Ghost AI defaults when env vars are absent", () => {
    expect(defaultRoutes).toEqual({
      signInUrl: "/sign-in",
      signUpUrl: "/sign-up",
    });
    expect(EDITOR_HOME_PATH).toBe("/editor");
  });

  test("honors env overrides and normalizes paths", () => {
    expect(
      getAuthRoutes({
        NEXT_PUBLIC_CLERK_SIGN_IN_URL: " login ",
        NEXT_PUBLIC_CLERK_SIGN_UP_URL: "/register/",
      })
    ).toEqual({
      signInUrl: "/login",
      signUpUrl: "/register",
    });
  });

  test("normalizes empty and root-like values to /", () => {
    expect(
      getAuthRoutes({
        NEXT_PUBLIC_CLERK_SIGN_IN_URL: "",
        NEXT_PUBLIC_CLERK_SIGN_UP_URL: "///",
      })
    ).toEqual({
      signInUrl: "/",
      signUpUrl: "/",
    });
  });
});

describe("isPublicPathname", () => {
  test("allows the root route", () => {
    expect(isPublicPathname("/", defaultRoutes)).toBe(true);
  });

  test("allows configured sign-in and sign-up routes", () => {
    expect(isPublicPathname("/sign-in", defaultRoutes)).toBe(true);
    expect(isPublicPathname("/sign-up", defaultRoutes)).toBe(true);
  });

  test("allows nested Clerk auth flows", () => {
    expect(isPublicPathname("/sign-in/factor-one", defaultRoutes)).toBe(true);
    expect(isPublicPathname("/sign-in/sso-callback", defaultRoutes)).toBe(
      true
    );
    expect(
      isPublicPathname("/sign-up/verify-email-address", defaultRoutes)
    ).toBe(true);
  });

  test("normalizes surrounding whitespace and trailing slashes", () => {
    expect(isPublicPathname(" /sign-in/ ", defaultRoutes)).toBe(true);
    expect(isPublicPathname("sign-up", defaultRoutes)).toBe(true);
  });

  test("does not treat lookalike prefixes as public", () => {
    expect(isPublicPathname("/sign-in-evil", defaultRoutes)).toBe(false);
    expect(isPublicPathname("/sign-up-evil", defaultRoutes)).toBe(false);
  });

  test("protects app and API routes by default", () => {
    expect(isPublicPathname("/editor", defaultRoutes)).toBe(false);
    expect(isPublicPathname("/api/projects", defaultRoutes)).toBe(false);
    expect(isPublicPathname("/shared/project-1", defaultRoutes)).toBe(false);
  });

  test("uses the configured auth routes rather than hardcoded defaults", () => {
    const customRoutes = {
      signInUrl: "/login",
      signUpUrl: "/register",
    };

    expect(isPublicPathname("/login", customRoutes)).toBe(true);
    expect(isPublicPathname("/login/reset", customRoutes)).toBe(true);
    expect(isPublicPathname("/register", customRoutes)).toBe(true);
    expect(isPublicPathname("/sign-in", customRoutes)).toBe(false);
  });
});
