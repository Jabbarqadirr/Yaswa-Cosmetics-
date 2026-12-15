"use client";

import type { ProductOption } from "@/data/types";
import { cn } from "@/lib/utils";

export function OptionPicker({
  options,
  value,
  onChange,
  idPrefix,
}: {
  options: ProductOption[];
  value: Record<string, string>;
  onChange: (next: Record<string, string>) => void;
  idPrefix: string;
}) {
  return (
    <div className="space-y-5">
      {options.map((opt) => (
        <fieldset key={opt.name}>
          <legend className="mb-3 text-xs uppercase tracking-[0.2em] text-mute">
            {opt.name}: <span className="text-ivory">{value[opt.name]}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {opt.values.map((v) => {
              const id = `${idPrefix}-${opt.name}-${v}`.replace(/\s+/g, "-");
              const checked = value[opt.name] === v;
              return (
                <label
                  key={v}
                  htmlFor={id}
                  className={cn(
                    "cursor-pointer rounded-full border px-4 py-2 text-sm transition-all duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold",
                    checked ? "border-gold bg-gold text-ink" : "border-white/15 text-ivory/80 hover:border-gold/60",
                  )}
                >
                  <input
                    id={id}
                    type="radio"
                    name={`${idPrefix}-${opt.name}`}
                    value={v}
                    checked={checked}
                    onChange={() => onChange({ ...value, [opt.name]: v })}
                    className="sr-only"
                  />
                  {v}
                </label>
              );
            })}
          </div>
        </fieldset>
      ))}
    </div>
  );
}

export const defaultOptions = (options?: ProductOption[]) =>
  Object.fromEntries((options ?? []).map((o) => [o.name, o.values[0]]));
