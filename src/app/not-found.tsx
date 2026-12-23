import type { Metadata } from "next";
import Link from "next/link";
import { Notice, Shell } from "@/components/booking/Shell";
import { btnOutline, btnPrimary } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found | Alderway" };

export default function NotFound() {
  return (
    <Shell>
      <Notice title="We can’t find that page" text="The link may be old or mistyped. You can still book a call or go back to the home page.">
        <Link href="/book" className={btnPrimary}>
          Book a free call
        </Link>
        <Link href="/" className={btnOutline}>
          Go to the home page
        </Link>
      </Notice>
    </Shell>
  );
}
