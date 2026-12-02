import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { stagger } from "./stagger";

export function FeatureGrid({
  items,
  columns = 3,
  className,
}: {
  /** An item without an icon wears the grid's diamond. */
  items: { title: string; body: string; icon?: ReactNode }[];
  columns?: 2 | 3 | 4;
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "grid gap-px overflow-hidden rounded-lg border border-line bg-line",
        columns === 2 && "sm:grid-cols-2",
        columns === 3 && "sm:grid-cols-2 lg:grid-cols-3",
        columns === 4 && "sm:grid-cols-2 lg:grid-cols-4",
        className,
      )}
    >
      {items.map((item, index) => (
        // The cell itself stays put — only its contents fade in, so the grid
        // never flashes as a bare block of separator colour.
        <li
          key={item.title}
          className="group relative bg-ink/80 p-6 backdrop-blur-sm transition-colors hover:bg-ink-raised/80"
        >
          <Reveal delay={stagger(index)}>
            <div
              className={cn(
                "flex items-center",
                item.icon ? "gap-3" : "gap-[1.125rem]",
              )}
            >
              {item.icon ? (
                // The icon's tile lights up like the diamond, and tilts as if
                // it had just been thrown.
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-line bg-ink-raised/60 text-ember-bright/80 transition-[color,border-color,box-shadow,transform] duration-500 ease-out group-hover:-rotate-6 group-hover:scale-110 group-hover:border-[hsl(var(--card-glow)/0.5)] group-hover:text-[hsl(var(--card-glow))] group-hover:shadow-[0_0_14px_hsl(var(--card-glow)/0.35)] motion-reduce:group-hover:transform-none"
                >
                  {item.icon}
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rotate-45 bg-ember-bright/50 transition-[background-color,box-shadow,transform] duration-500 ease-out group-hover:scale-125 group-hover:bg-[hsl(var(--card-glow))] group-hover:shadow-[0_0_14px_hsl(var(--card-glow)/0.55)]"
                />
              )}
              <h3 className="text-sm font-semibold">{item.title}</h3>
            </div>
            <p
              className={cn(
                "mt-2 text-sm leading-relaxed text-fg-faint",
                item.icon ? "pl-11" : "pl-6",
              )}
            >
              {item.body}
            </p>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
