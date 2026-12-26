"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useInView } from "motion/react";
import { skills } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";

// shortcut: one letter per keycap, max 15 skills; extend the string if more are added
const LETTERS = "QWERTASDFGZXCVB";

// dark icon on light caps (JS yellow, React cyan), white elsewhere
const ink = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 160 ? "#0a0a0a" : "#fafafa";
};

const side = "absolute bg-[color-mix(in_srgb,var(--c)_62%,black)]";

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [active, setActive] = useState<number | null>(null);
  const [pressed, setPressed] = useState<number | null>(null);

  useEffect(() => {
    if (!inView) return;
    const idx = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.ctrlKey || e.metaKey || e.altKey || t.closest("input, textarea, [contenteditable]")) return -1;
      const i = LETTERS.indexOf(e.key.toUpperCase());
      return i < skills.length ? i : -1;
    };
    const down = (e: KeyboardEvent) => {
      const i = idx(e);
      if (i < 0) return;
      setPressed(i);
      setActive(i);
    };
    const up = () => setPressed(null);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [inView]);

  const current = active === null ? null : skills[active];

  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-24 md:px-6">
      <SectionHeading label="02 — Skills" title="Skills & Technologies" />

      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div aria-live="polite" className="order-2 min-h-28 lg:order-1">
          {current ? (
            <>
              <p className="font-mono text-xs uppercase tracking-widest text-muted">{current.category}</p>
              <p className="mt-2 font-display text-4xl font-bold tracking-tight md:text-6xl">{current.name}</p>
            </>
          ) : (
            <p className="font-mono text-sm text-muted">
              hint: press a key <span aria-hidden>⌨</span> or tap a keycap
            </p>
          )}
        </div>

        <div ref={ref} className="order-1 flex h-[340px] items-center justify-center sm:h-[440px] lg:order-2">
          <div
            role="group"
            aria-label="Skills keyboard"
            className="grid grid-cols-5 gap-[calc(var(--k)*0.14)] [--d:calc(var(--k)*0.32)] [--k:clamp(44px,11vw,76px)] [transform-style:preserve-3d] [transform:rotateX(55deg)_rotateZ(-45deg)]"
          >
            {skills.map(({ name, category, icon: Icon, color }, i) => {
              const down = pressed === i;
              return (
                <button
                  key={name}
                  type="button"
                  aria-label={`${name}, ${category}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onPointerDown={() => {
                    setPressed(i);
                    setActive(i);
                  }}
                  onPointerUp={() => setPressed(null)}
                  onPointerLeave={() => setPressed(null)}
                  style={{ "--c": color, "--z": down ? "calc(var(--d) * 0.3)" : "var(--d)" } as CSSProperties}
                  className="group relative size-[var(--k)] cursor-pointer outline-none [transform-style:preserve-3d]"
                >
                  {/* top face; the four sides hang from its edges down to the plate */}
                  <span
                    className="absolute inset-0 flex items-center justify-center rounded-[18%] bg-[var(--c)] transition-transform duration-100 [transform-style:preserve-3d] [transform:translateZ(var(--z))] group-hover:brightness-110 group-focus-visible:ring-2 group-focus-visible:ring-fg"
                    style={{ color: ink(color) }}
                  >
                    <Icon aria-hidden className="size-[46%] [transform:rotateZ(45deg)]" />
                    <span aria-hidden className="absolute left-[12%] top-[8%] font-mono text-[10px] opacity-60">
                      {LETTERS[i]}
                    </span>
                    <span className={`${side} left-0 top-full h-[var(--z)] w-full origin-top [transform:rotateX(-90deg)] transition-[height] duration-100`} />
                    <span className={`${side} left-full top-0 h-full w-[var(--z)] origin-left [transform:rotateY(90deg)] transition-[width] duration-100`} />
                    <span className={`${side} bottom-full left-0 h-[var(--z)] w-full origin-bottom [transform:rotateX(90deg)] transition-[height] duration-100`} />
                    <span className={`${side} right-full top-0 h-full w-[var(--z)] origin-right [transform:rotateY(-90deg)] transition-[width] duration-100`} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
