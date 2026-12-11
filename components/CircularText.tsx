"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import "./CircularText.css";

type OnHover = "slowDown" | "speedUp" | "pause" | "goBonkers";

/**
 * Elder Futhark, from the Unicode Runic block (U+16A0). Geist carries no Runic
 * coverage, so these fall through the stack to whatever face the OS has for
 * them — present by default on macOS and Windows, but a bare Linux box without
 * a Noto font would show tofu.
 */
const RUNES = Array.from(
  "\u16A0\u16A2\u16A6\u16A8\u16B1\u16B2\u16B7\u16B9\u16BA\u16BE\u16C1\u16C3\u16C7\u16C8\u16C9\u16CA\u16CF\u16D2\u16D6\u16D7\u16DA\u16DC\u16DE\u16DF",
);

const STEP_MS = 42; // gap between two letters starting to turn
const CHURN_MS = 150; // how long a letter cycles before it settles
const PHASE_MS = 52; // one glyph per phase while churning, so it steps instead of strobing

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const getReducedMotion = () => window.matchMedia(REDUCED_MOTION).matches;
const getReducedMotionOnServer = () => false;

/** Fisher-Yates, returned as ranks[slot] = that slot's place in the turn order. */
function shuffledRanks(length: number): number[] {
  const slots = Array.from({ length }, (_, index) => index);
  for (let i = length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [slots[i], slots[j]] = [slots[j], slots[i]];
  }
  const ranks = new Array<number>(length);
  slots.forEach((slot, rank) => {
    ranks[slot] = rank;
  });
  return ranks;
}

const randomRune = () => RUNES[Math.floor(Math.random() * RUNES.length)];

/** Runes need the stroke compensation in the stylesheet; letters do not. */
function isRune(glyph: string): boolean {
  const code = glyph.codePointAt(0) ?? 0;
  return code >= 0x16a0 && code <= 0x16ff;
}

interface CircularTextProps {
  text: string;
  /** Seconds per full turn. */
  spinDuration?: number;
  onHover?: OnHover;
  className?: string;
  size?: number | string;
  /** Carve the letters into runes, one at a time, in a fresh random order. */
  runic?: boolean;
}

/**
 * Seconds per turn while the pointer is over the ring. The spin is one
 * requestAnimationFrame loop writing a transform — the whole animation library
 * this once leaned on weighed 190 kB, all of it on the entrance's critical
 * path, for a linear rotation and one speed change.
 */
function hoverDuration(mode: OnHover, base: number): number {
  switch (mode) {
    case "slowDown":
      return base * 2;
    case "speedUp":
      return base / 4;
    case "pause":
      return Infinity;
    case "goBonkers":
      return base / 20;
  }
}

export default function CircularText({
  text,
  spinDuration = 20,
  onHover = "speedUp",
  className = "",
  size = 200,
  runic = false,
}: CircularTextProps) {
  const letters = useMemo(() => Array.from(text), [text]);
  const ring = useRef<HTMLDivElement>(null);
  // Degrees, and seconds per turn: both read by the loop, neither rendered.
  const angle = useRef(0);
  const duration = useRef(spinDuration);
  const [bonkers, setBonkers] = useState(false);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getReducedMotionOnServer,
  );

  // null means "plain text", so a run that never happens costs no state and the
  // letters cannot go stale if `text` changes.
  const [glyphs, setGlyphs] = useState<string[] | null>(null);
  // What is actually on screen: an interrupted run must turn back from the
  // glyphs the eye last saw, not from the ones it was heading for.
  const onScreen = useRef<string[]>(letters);
  const everRunic = useRef(false);

  useEffect(() => {
    duration.current = spinDuration;
  }, [spinDuration]);

  // Readers who asked for less motion get a still ring: at 120 s a turn it is
  // gentle, but it is motion with no purpose beyond itself.
  useEffect(() => {
    const node = ring.current;
    if (!node || reducedMotion) return;

    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const seconds = duration.current;
      if (Number.isFinite(seconds) && seconds > 0) {
        angle.current = (angle.current + ((now - last) / 1000) * (360 / seconds)) % 360;
        node.style.transform = `rotate(${angle.current}deg)`;
      }
      last = now;
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    // Nothing to undo before the first hover.
    if (!runic && !everRunic.current) return;
    everRunic.current = true;

    const length = letters.length;
    const ranks = shuffledRanks(length);
    const seed = Math.floor(Math.random() * RUNES.length);
    const from =
      onScreen.current.length === length ? onScreen.current : letters;
    const to = runic
      ? letters.map((letter) => (letter.trim() ? randomRune() : letter))
      : letters;

    const total = (length - 1) * STEP_MS + CHURN_MS;
    const started = performance.now();
    let frame = 0;

    const draw = (now: number) => {
      const elapsed = now - started;
      const next = letters.map((letter, index) => {
        if (!letter.trim()) return letter;
        const local = elapsed - ranks[index] * STEP_MS;
        if (local <= 0) return from[index];
        if (local >= CHURN_MS) return to[index];
        const phase = Math.floor(local / PHASE_MS);
        return RUNES[(index * 7 + phase * 13 + seed) % RUNES.length];
      });

      onScreen.current = next;
      setGlyphs(next);

      if (elapsed < total) {
        frame = requestAnimationFrame(draw);
      } else if (!runic) {
        setGlyphs(null);
      }
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [letters, runic, reducedMotion]);

  const handleHoverStart = () => {
    duration.current = hoverDuration(onHover, spinDuration);
    if (onHover === "goBonkers") setBonkers(true);
  };

  const handleHoverEnd = () => {
    duration.current = spinDuration;
    setBonkers(false);
  };

  const shown = glyphs ?? letters;

  return (
    /* Decoration: spelled out one span per letter — runes, on hover — it
       would be read a glyph at a time. The logo inside carries the name. */
    <div
      ref={ring}
      aria-hidden="true"
      className={`circular-text ${className}`}
      style={{ width: size, height: size, scale: bonkers ? "0.8" : undefined }}
      onMouseEnter={handleHoverStart}
      onMouseLeave={handleHoverEnd}
    >
      {shown.map((glyph, i) => {
        const rotationDeg = (360 / shown.length) * i;
        const factor = Math.PI / shown.length;
        const x = factor * i;
        const y = factor * i;
        const transform = `rotateZ(${rotationDeg}deg) translate3d(${x}px, ${y}px, 0)`;

        return (
          <span
            key={i}
            className={isRune(glyph) ? "rune" : undefined}
            style={{ transform }}
          >
            {glyph}
          </span>
        );
      })}
    </div>
  );
}
