import type { Metadata } from "next";
import { Booking } from "@/components/funnel/Booking";

export const metadata: Metadata = { title: "Book your free design call | Lumenridge Solar" };

export default function BookPage() {
  return <Booking />;
}
