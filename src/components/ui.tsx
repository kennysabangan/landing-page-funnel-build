import {
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  Menu,
  Plus,
  User,
  Video,
  X,
} from "lucide-react";
import type { ReactNode } from "react";

const btn =
  "inline-flex min-h-12 items-center justify-center rounded-lg px-6 text-center text-base font-semibold whitespace-nowrap transition-colors duration-150";
export const btnPrimary = `${btn} bg-blue text-white hover:bg-blue-dark active:bg-blue-dark disabled:cursor-progress disabled:bg-blue-dark`;
export const btnOutline = `${btn} border border-field bg-white text-ink hover:border-blue hover:text-blue`;

export const container = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";
export const section = "py-20 lg:py-28";

const ICONS = {
  clock: Clock,
  video: Video,
  globe: Globe,
  calendar: Calendar,
  user: User,
  check: Check,
  left: ChevronLeft,
  right: ChevronRight,
  down: ChevronDown,
  plus: Plus,
  menu: Menu,
  close: X,
};

export type IconName = keyof typeof ICONS;

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  const Lucide = ICONS[name];
  return <Lucide aria-hidden="true" size={18} strokeWidth={1.5} className={`shrink-0 ${className}`} />;
}

export function Heading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
      <h2 className="text-[2rem] leading-[1.15] font-semibold sm:text-[2.5rem]">{title}</h2>
      {children && <p className="max-w-[52ch] text-lg text-balance">{children}</p>}
    </div>
  );
}
