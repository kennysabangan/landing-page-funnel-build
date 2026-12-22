import Image from "next/image";
import type { ReactNode } from "react";
import { EVENT } from "@/lib/booking";
import maya from "../../../public/photos/host-maya.jpg";
import { Icon, type IconName } from "../ui";

export const card = "mx-auto w-full max-w-[560px] overflow-hidden rounded-lg bg-white shadow-widget lg:flex lg:min-h-[590px]";

export function Row({ icon, children }: { icon: IconName; children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <Icon name={icon} className="mt-px size-5 text-muted" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/** Left column of the widget. `children` holds the rows that change between steps. */
export function Host({ back, children }: { back?: ReactNode; children?: ReactNode }) {
  return (
    <aside className="border-b border-line p-5 sm:p-7 lg:w-[280px] lg:shrink-0 lg:border-r lg:border-b-0 lg:py-7 lg:pr-5">
      {back}
      <div className="flex items-center gap-4 lg:block">
        <Image src={maya} alt="" width={64} height={64} preload className="size-14 rounded-full object-cover lg:size-16" />
        <div>
          <p className="text-[0.9375rem] font-semibold text-muted lg:mt-4">{EVENT.host}</p>
          <h1 className="text-xl leading-tight font-bold lg:mt-1">{EVENT.title}</h1>
        </div>
      </div>
      <div className="mt-5 space-y-3 text-[0.9375rem] leading-snug font-medium text-body lg:mt-6 lg:space-y-4">
        <div className="flex flex-wrap gap-x-6 gap-y-3 lg:block lg:space-y-4">
          <Row icon="clock">30 min</Row>
          <Row icon="video">Google Meet web conference</Row>
        </div>
        {children}
      </div>
    </aside>
  );
}
