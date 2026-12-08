/**
 * "Our approach" as stacking cards: each step is a large card that sticks below
 * the header, and the next one slides up over it as you scroll, each a shade
 * deeper. Plain CSS (position: sticky), so there's no script and nothing to
 * switch off under reduced motion.
 */
import type { CSSProperties } from "react";

type Step = { title: string; text: string };

// From a lighter teal to the darkest (the last two are the navy and night tokens).
const shades = ["#1f5a73", "#18485e", "#153a4c", "#0b2430"];

export function ApproachStack({ steps }: { steps: Step[] }) {
  return (
    <ol className="mt-14">
      {steps.map((step, i) => (
        <li
          key={step.title}
          // Each card stops a little lower than the one before, so the stack shows its edges.
          style={{ "--i": i } as CSSProperties}
          className="sticky top-[calc(5rem+var(--i)*22px)] pb-6 md:top-[calc(6rem+var(--i)*22px)]"
        >
          <div
            style={{ background: shades[i % shades.length] }}
            className="grid min-h-[280px] gap-6 p-8 text-white shadow-[0_-20px_40px_-20px_rgba(0,0,0,0.35)] md:min-h-[340px] md:grid-cols-[auto_1fr] md:gap-14 md:p-14"
          >
            <span aria-hidden className="font-heading text-7xl font-extralight leading-none text-steel md:text-9xl">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="self-end">
              <h3 className="headline text-4xl md:text-5xl">{step.title}</h3>
              <p className="mt-4 max-w-lg text-lg text-white/85">{step.text}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
