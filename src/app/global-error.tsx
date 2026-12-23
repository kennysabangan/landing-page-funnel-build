"use client";

import { Notice, Shell } from "@/components/booking/Shell";
import { btnOutline, btnPrimary } from "@/components/ui";
import { inter } from "./fonts";
import "./globals.css";

// Replaces the framework's default error page, which follows the device's dark theme.
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-dvh">
        <title>Something went wrong | Alderway</title>
        <Shell>
          <Notice title="This page didn’t load" text="Please try again. If it keeps happening, email us and we will book your call by hand.">
            <button type="button" onClick={() => retry()} className={btnPrimary}>
              Try again
            </button>
            <a href="mailto:hello@scalesolving.com" className={btnOutline}>
              Email us
            </a>
          </Notice>
        </Shell>
      </body>
    </html>
  );
}
