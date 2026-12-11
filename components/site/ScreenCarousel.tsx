"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

import { ArrowLeftIcon, ArrowRightIcon } from "@/components/Icons";
import { cn } from "@/lib/utils";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
/** Past this many pixels, a press on the row is a drag rather than a click. */
const DRAG_THRESHOLD = 4;
/** How far a flick carries on, in milliseconds of its release speed. */
const FLICK_MS = 180;

const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia(REDUCED_MOTION).matches ? "auto" : "smooth";

/**
 * A row of phone screens that scrolls sideways and snaps on each one. The
 * buttons move one screen at a time and grey out at either end; touch, trackpad
 * and the keyboard (the row takes focus) scroll it natively, and a mouse drags
 * it like a finger: the row follows the pointer, then a flick carries on and
 * settles on the nearest screen.
 */
export function ScreenCarousel({
  screens,
  label,
  previous,
  next,
}: {
  screens: { src: string; alt: string }[];
  label: string;
  previous: string;
  next: string;
}) {
  const row = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{
    pointer: number;
    startX: number;
    startScroll: number;
    moved: boolean;
    samples: { x: number; t: number }[];
  } | null>(null);

  useEffect(() => {
    const list = row.current;
    if (!list) return;
    const measure = () =>
      setEdges({
        start: list.scrollLeft <= 1,
        end: list.scrollLeft + list.clientWidth >= list.scrollWidth - 1,
      });
    measure();
    list.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      list.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const step = (direction: 1 | -1) => {
    const list = row.current;
    const card = list?.firstElementChild;
    if (!list || !(card instanceof HTMLElement)) return;
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    list.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: scrollBehavior(),
    });
  };

  // Touch scrolls natively; only a mouse needs the row to follow it by hand.
  const onPointerDown = (event: ReactPointerEvent<HTMLUListElement>) => {
    const list = row.current;
    if (!list || event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = {
      pointer: event.pointerId,
      startX: event.clientX,
      startScroll: list.scrollLeft,
      moved: false,
      samples: [{ x: event.clientX, t: event.timeStamp }],
    };
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLUListElement>) => {
    const list = row.current;
    const state = drag.current;
    if (!list || !state || event.pointerId !== state.pointer) return;
    const dx = event.clientX - state.startX;
    if (!state.moved) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return;
      state.moved = true;
      // Snapping would pull the row back under the pointer at every move.
      list.style.scrollSnapType = "none";
      list.setPointerCapture(event.pointerId);
      setDragging(true);
    }
    list.scrollLeft = state.startScroll - dx;
    state.samples = [...state.samples, { x: event.clientX, t: event.timeStamp }].slice(-5);
  };

  const endDrag = (event: ReactPointerEvent<HTMLUListElement>) => {
    const list = row.current;
    const state = drag.current;
    if (!list || !state || event.pointerId !== state.pointer) return;
    drag.current = null;
    if (!state.moved) return;
    setDragging(false);
    if (list.hasPointerCapture(event.pointerId)) list.releasePointerCapture(event.pointerId);

    // Carry the release speed a little further, then settle on the nearest
    // screen, as a finger's flick would.
    const first = state.samples[0];
    const last = state.samples[state.samples.length - 1];
    const elapsed = last && first ? last.t - first.t : 0;
    const velocity = first && last && elapsed > 0 ? (last.x - first.x) / elapsed : 0;
    const max = list.scrollWidth - list.clientWidth;
    const projected = list.scrollLeft - velocity * FLICK_MS;
    const cards = Array.from(list.children) as HTMLElement[];
    const origin = cards[0]?.offsetLeft ?? 0;
    const stops = [...cards.map((card) => Math.min(card.offsetLeft - origin, max)), max];
    const target = stops.reduce((best, stop) =>
      Math.abs(stop - projected) < Math.abs(best - projected) ? stop : best,
    );

    // Unless a new drag has taken the row meanwhile.
    const restore = () => {
      if (!drag.current?.moved) list.style.scrollSnapType = "";
    };
    if (Math.abs(target - list.scrollLeft) < 1) {
      restore();
      return;
    }
    list.addEventListener("scrollend", restore, { once: true });
    // Browsers without scrollend get the snapping back once the glide is over.
    window.setTimeout(restore, 600);
    list.scrollTo({ left: target, behavior: scrollBehavior() });
  };

  const button =
    "grid h-10 w-10 place-items-center rounded-full border border-line bg-ink-raised text-fg-dim transition-colors hover:text-interactive focus-visible:text-interactive disabled:pointer-events-none disabled:opacity-40";

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className="space-y-5">
      <ul
        ref={row}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={cn(
          "relative -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] sm:-mx-0 sm:scroll-px-0 sm:px-0 [&::-webkit-scrollbar]:hidden",
          // A hand that grabs, only where a mouse can grab.
          "[@media(pointer:fine)]:cursor-grab",
          dragging && "select-none [@media(pointer:fine)]:cursor-grabbing",
        )}
      >
        {screens.map((screen, index) => (
          <li
            key={screen.src}
            aria-roledescription="slide"
            aria-label={`${index + 1} / ${screens.length}`}
            className="w-[62%] shrink-0 snap-start sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)]"
          >
            <figure className="surface overflow-hidden rounded-lg p-1.5 shadow-lift">
              <Image
                src={screen.src}
                alt={screen.alt}
                width={720}
                height={1280}
                sizes="(max-width: 640px) 62vw, (max-width: 1024px) 33vw, 25vw"
                draggable={false}
                className="h-auto w-full rounded-md"
                /* Lazy, all of them: the row sits below the fold on every
                   screen, and preloading its first slides only queued them
                   in the head against what the reader actually sees. */
                loading="lazy"
              />
            </figure>
          </li>
        ))}
      </ul>
      <div className="flex justify-end gap-2 print:hidden">
        <button type="button" className={button} onClick={() => step(-1)} disabled={edges.start} aria-label={previous}>
          <ArrowLeftIcon className="h-4 w-4" />
        </button>
        <button type="button" className={button} onClick={() => step(1)} disabled={edges.end} aria-label={next}>
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
