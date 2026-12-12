import type { Metadata } from "next";
import { ThankYou } from "@/components/funnel/ThankYou";

export const metadata: Metadata = {
  title: "You're booked | Lumenridge Solar",
  robots: { index: false },
};

export default function ThankYouPage() {
  return <ThankYou />;
}
