import type { Metadata } from "next";
import "./globals.css";
import { Suspense } from "react";
import { Providers } from "./providers";

// Prototype: routes read client-side state (paths, params) and mock time,
// so render them at request time rather than prerendering at build.
export const instant = false;

export const metadata: Metadata = {
  title: "Northbeam — IT Helpdesk",
  description:
    "Agentic AI-powered IT helpdesk for modern teams: instant answers, ticket triage, and controlled access requests.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="h-full"
    >
      <body className="h-full antialiased">
        <Suspense fallback={null}>
          <Providers>{children}</Providers>
        </Suspense>
      </body>
    </html>
  );
}
