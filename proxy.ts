import { clerkMiddleware } from "@clerk/nextjs/server";
import { isPublicPathname } from "@/lib/auth-routes";

export default clerkMiddleware(async (auth, req) => {
  if (!isPublicPathname(req.nextUrl.pathname)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and static assets unless referenced in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API and tRPC routes
    "/(api|trpc)(.*)",
  ],
};
