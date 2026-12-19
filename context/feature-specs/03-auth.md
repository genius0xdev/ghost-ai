# 03 — Authentication

Set up Clerk in the Next.js app: provider, auth pages, redirects, route protection, and user menu.

## Clerk Setup

- Link the project to the Ghost AI Clerk development instance.
- Configure `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` in `.env.local` using that instance’s keys.
- Set `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in` and `NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up`.
- Run `clerk doctor` to verify the setup.

## Design

Use Clerk’s `dark` theme from `@clerk/ui/themes` as the base.

Override Clerk appearance variables using the app’s existing CSS variables. Do not hardcode colors.

Sign-in and sign-up pages:

- large screens: simple two-panel layout
- left: compact logo, tagline, short text-only feature list
- right: centered Clerk form
- small screens: form only
- no gradients
- no oversized hero sections
- no feature cards
- no scroll-heavy layouts

Keep the layout minimal and professional.

## Implementation

- Wrap the root layout with `ClerkProvider` using Clerk’s `dark` theme.
- Create sign-in and sign-up pages using Clerk’s built-in components on catch-all routes.
- Use `proxy.ts` at the project root, not `middleware.ts`.
- Allow unauthenticated access to `/`, the sign-in and sign-up paths defined by the existing Clerk env vars, and their nested Clerk flow paths. Allow framework and public assets to load without a session. Protect all other app routes by default.
- Update `/`:
  - authenticated users redirect to `/editor`
  - unauthenticated users redirect to `/sign-in`
- Default to `/editor` after direct sign-in or sign-up. If a protected page initiated sign-in, preserve Clerk’s return to that page. Redirect to `/sign-in` after logout.
- Protect `/editor` on the server and render the editor chrome shell there.
- Add Clerk’s built-in `UserButton` to the editor navbar right section for profile settings and logout.
- Keep Clerk’s default user menu and profile flows intact. Do not rebuild or heavily customize Clerk internals.
- Use existing Clerk env vars. Do not rename or invent new ones.

## Dependencies

Install `@clerk/nextjs` and `@clerk/ui` if missing.

## Check When Done

- `proxy.ts` exists at the root.
- All app routes are protected except `/` and the configured public auth paths, including their nested Clerk flows. Assets needed by public pages load without a session.
- Auth pages use CSS variables with no hardcoded colors.
- `ClerkProvider` wraps the root layout.
- `npm run build` passes.
- In a browser, verify both redirects from `/`, confirm signed-out users cannot open `/editor`, confirm a signed-in user reaches `/editor` and can open their profile and sign out to `/sign-in`, and verify that both auth pages show two panels on large screens and only the form on small screens.
