import type { ComponentProps } from "react";
import type { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/ui/themes";

type ClerkProviderAppearance = NonNullable<
  ComponentProps<typeof ClerkProvider>["appearance"]
>;

const sharedVariables = {
  colorPrimary: "var(--accent-primary)",
  colorPrimaryForeground: "var(--bg-base)",
  colorBackground: "var(--bg-surface)",
  colorForeground: "var(--text-primary)",
  colorMuted: "var(--bg-subtle)",
  colorMutedForeground: "var(--text-muted)",
  colorInput: "var(--bg-elevated)",
  colorInputForeground: "var(--text-primary)",
  colorBorder: "var(--border-default)",
  colorNeutral: "var(--text-primary)",
  colorDanger: "var(--state-error)",
  colorSuccess: "var(--state-success)",
  colorWarning: "var(--state-warning)",
  colorModalBackdrop: "var(--bg-scrim)",
  colorRing: "var(--accent-primary-dim)",
  fontFamily: "var(--font-geist-sans)",
  fontFamilyButtons: "var(--font-geist-sans)",
  fontFamilyMono: "var(--font-geist-mono)",
  borderRadius: "var(--radius)",
};

/**
 * Clerk appearance configuration built on `@clerk/ui/themes` `dark` and
 * mapped strictly to Ghost AI CSS custom properties from `app/globals.css`.
 */
export const clerkAppearance: ClerkProviderAppearance = {
  theme: dark,
  variables: sharedVariables,
};

/**
 * Auth-page appearance for `/sign-in` and `/sign-up`: inherits the global
 * palette tokens, then applies the Ghost AI 4px spacing scale and comfortable
 * control density tier (`ui-context.md`) without touching Clerk profile flows.
 */
export const clerkAuthAppearance: ClerkProviderAppearance = {
  variables: {
    ...sharedVariables,
    fontSize: "0.875rem",
  },
  elements: {
    rootBox: {
      width: "100%",
      maxWidth: "26rem",
    },
    cardBox: {
      width: "100%",
      maxWidth: "26rem",
      backgroundColor: "var(--bg-surface)",
      border: "1px solid var(--border-default)",
      borderRadius: "calc(var(--radius) * 1.8)",
      boxShadow: "none",
    },
    card: {
      backgroundColor: "transparent",
      borderWidth: 0,
      borderRadius: 0,
      boxShadow: "none",
      padding: "2rem",
      gap: "1.5rem",
      marginBlockStart: 0,
      marginInline: 0,
    },
    headerTitle: {
      fontSize: "1.25rem",
      fontWeight: 600,
      lineHeight: 1.3,
      marginBottom: "0.25rem",
    },
    main: {
      gap: "1.5rem",
    },
    socialButtons: {
      gap: "0.75rem",
    },
    socialButtonsBlockButton: {
      minHeight: "2.5rem",
      gap: "0.5rem",
      padding: "0.5rem 0.75rem",
      borderRadius: "0.625rem",
      color: "var(--text-primary)",
      fontSize: "0.875rem",
      fontWeight: 500,
      "> span": {
        gap: "0.5rem",
      },
      "&[data-variant='outline']": {
        border: "1px solid var(--border-default)",
        backgroundColor: "transparent",
        boxShadow: "none",
        "&:hover": {
          backgroundColor: "var(--bg-elevated)",
          borderColor: "var(--border-subtle)",
          boxShadow: "none",
        },
        "&:focus": {
          boxShadow: "none",
        },
        "&:focus:not(:focus-visible)": {
          boxShadow: "none",
        },
        "&:focus-visible": {
          outline: "none",
          borderColor: "var(--accent-primary)",
          boxShadow: "0 0 0 3px var(--accent-primary-dim)",
        },
      },
    },
    socialButtonsBlockButtonText: {
      color: "var(--text-primary)",
      fontSize: "0.875rem",
      fontWeight: 500,
    },
    dividerText: {
      margin: "0 0.75rem",
      color: "var(--text-muted)",
    },
    dividerLine: {
      backgroundColor: "var(--border-default)",
    },
    form: {
      gap: "1.5rem",
      "> div": {
        gap: "1rem",
      },
    },
    formFieldInput: {
      minHeight: "2.5rem",
      maxHeight: "none",
      padding: "0.5rem 0.75rem",
      borderRadius: "0.625rem",
      backgroundColor: "var(--bg-elevated)",
      color: "var(--text-primary)",
      fontSize: "0.875rem",
      "&[data-variant='default']": {
        border: "1px solid var(--border-default)",
        boxShadow: "none",
        "&.cl-formFieldInput__password": {
          paddingInlineEnd: "2.5rem",
        },
        "&:hover": {
          borderColor: "var(--border-subtle)",
          boxShadow: "none",
        },
        "&:focus": {
          outline: "none",
          borderColor: "var(--accent-primary)",
          boxShadow: "0 0 0 3px var(--accent-primary-dim)",
        },
      },
    },
    formButtonPrimary: {
      minHeight: "2.5rem",
      padding: "0.5rem 1rem",
      borderRadius: "0.625rem",
      fontSize: "0.875rem",
      fontWeight: 500,
      color: "var(--bg-base)",
      backgroundColor: "var(--accent-primary)",
      "&[data-variant='solid']": {
        borderWidth: 0,
        "&:after": {
          display: "none",
        },
        "&[data-color='primary']": {
          backgroundColor: "var(--accent-primary)",
          boxShadow: "none",
          "&:hover": {
            backgroundColor: "var(--accent-primary)",
            filter: "brightness(1.08)",
          },
          "&:focus": {
            boxShadow: "none",
          },
          "&:focus:not(:focus-visible)": {
            boxShadow: "none",
          },
          "&:focus-visible": {
            outline: "2px solid var(--accent-primary)",
            outlineOffset: "2px",
            boxShadow: "none",
          },
        },
      },
    },
    footer: {
      backgroundColor: "transparent",
      marginTop: 0,
      paddingTop: 0,
      borderTop: "1px solid var(--border-default)",
    },
    footerAction: {
      gap: "0.5rem",
    },
  },
};
