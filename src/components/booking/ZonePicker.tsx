import { useId } from "react";
import { zoneLabel, zoneOptions } from "@/lib/booking";
import { Icon } from "../ui";
import { Row } from "./Host";

export function ZonePicker({ zone, home, onChange }: { zone: string; home: string; onChange: (zone: string) => void }) {
  const id = useId();
  return (
    <Row icon="globe">
      {/* The select sits invisibly over the label so long zone names can wrap. */}
      <div className="group relative -mx-1 rounded px-1 outline-blue has-focus-visible:outline-2">
        <span aria-hidden="true" className="text-ink group-hover:text-blue">
          {zoneLabel(zone)}&nbsp;
          <Icon name="down" className="inline size-4 align-[-0.2em]" />
        </span>
        <span aria-hidden="true" className="block text-sm font-normal">
          (you can change this)
        </span>
        <label htmlFor={id} className="sr-only">
          Time zone
        </label>
        <select
          id={id}
          value={zone}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 size-full appearance-none text-base opacity-0"
        >
          {zoneOptions(home).map((z) => (
            <option key={z.id} value={z.id}>
              {z.label}
            </option>
          ))}
        </select>
      </div>
    </Row>
  );
}
