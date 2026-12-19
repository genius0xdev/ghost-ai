import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Geist, Geist_Mono } from "next/font/google";
import { EDITOR_HOME_PATH, getAuthRoutes } from "@/lib/auth-routes";
import { clerkAppearance } from "@/lib/clerk-appearance";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ghost AI",
  description: "Real-time collaborative system design workspace",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const { signInUrl } = getAuthRoutes();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <ClerkProvider
          appearance={clerkAppearance}
          signInFallbackRedirectUrl={EDITOR_HOME_PATH}
          signUpFallbackRedirectUrl={EDITOR_HOME_PATH}
          afterSignOutUrl={signInUrl}
        >
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
