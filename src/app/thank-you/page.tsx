import type { Metadata } from "next";
import { Suspense } from "react";
import { Confirmation } from "@/components/booking/Confirmation";
import { Shell } from "@/components/booking/Shell";

export const metadata: Metadata = {
  title: "You are scheduled | Alderway",
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <Shell>
      <div className="mx-auto min-h-[580px] w-full max-w-[600px] rounded-lg bg-white px-5 py-10 shadow-widget sm:px-14">
        <Suspense fallback={null}>
          <Confirmation />
        </Suspense>
      </div>
    </Shell>
  );
}
