import type { Metadata } from "next";
import { Suspense } from "react";
import { Host, card } from "@/components/booking/Host";
import { Shell } from "@/components/booking/Shell";
import { Widget } from "@/components/booking/Widget";

export const metadata: Metadata = {
  title: "Book a Free Funnel Review | Alderway",
  description: "Pick a time for a free 30-minute review of your website. Portfolio demo by Kenneth Sabangan.",
};

function Loading() {
  return (
    <div className={`${card} lg:max-w-[780px]`}>
      <Host />
      <div className="min-h-[470px] flex-1 p-5 sm:p-7 lg:px-8">
        <h2 className="text-xl font-bold">Select a Date &amp; Time</h2>
        <noscript>
          <p className="mt-6">
            The calendar needs JavaScript. You can also email <a href="mailto:hello@scalesolving.com">hello@scalesolving.com</a>.
          </p>
        </noscript>
      </div>
    </div>
  );
}

export default function BookPage() {
  return (
    <Shell>
      <Suspense fallback={<Loading />}>
        <Widget />
      </Suspense>
    </Shell>
  );
}
