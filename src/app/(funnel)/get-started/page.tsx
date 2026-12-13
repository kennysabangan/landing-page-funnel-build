import type { Metadata } from "next";
import { QuizFunnel } from "@/components/funnel/QuizFunnel";

export const metadata: Metadata = { title: "See your solar savings | Lumenridge Solar" };

export default function GetStartedPage() {
  return <QuizFunnel />;
}
