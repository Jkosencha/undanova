/**
 * "Technologies used" on project pages: each technology as its logo, in its
 * own brand colour, with the name underneath. Logos come from Simple Icons;
 * a technology without one (such as Paystack) shows as a name-only tile.
 */
import {
  type SimpleIcon,
  siCss,
  siFlask,
  siHtml5,
  siJavascript,
  siNodedotjs,
  siPostgresql,
  siPwa,
  siReact,
  siSqlalchemy,
  siSupabase,
  siTailwindcss,
  siTypescript,
} from "simple-icons";

// Keyed by the names used in src/content/work.ts.
const logos: Record<string, SimpleIcon> = {
  React: siReact,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  HTML: siHtml5,
  CSS: siCss,
  "Tailwind CSS": siTailwindcss,
  "Node.js": siNodedotjs,
  Supabase: siSupabase,
  PostgreSQL: siPostgresql,
  Flask: siFlask,
  SQLAlchemy: siSqlalchemy,
  "Offline PWA": siPwa,
};

export function TechStack({ items }: { items: string[] }) {
  return (
    <ul className="mt-8 flex flex-wrap justify-center gap-3">
      {items.map((name) => {
        const logo = logos[name];
        return (
          <li
            key={name}
            className="flex w-28 flex-col items-center gap-3 border border-navy/15 bg-white px-3 py-5 text-center"
          >
            {logo ? (
              <>
                <svg viewBox="0 0 24 24" aria-hidden className="size-9" fill={`#${logo.hex}`}>
                  <path d={logo.path} />
                </svg>
                <span className="text-xs text-ink">{name}</span>
              </>
            ) : (
              <span className="flex flex-1 items-center font-heading text-base text-navy">{name}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
