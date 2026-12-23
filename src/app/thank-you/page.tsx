import type { Metadata } from "next";
import { Suspense } from "react";
import { Confirmation } from "@/components/booking/Confirmation";
import { Shell } from "@/components/booking/Shell";

export const metadata: Metadata = {
  title: "Your call is scheduled | Alderway",
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <Shell>
      <Suspense fallback={null}>
        <Confirmation />
      </Suspense>
    </Shell>
  );
}
