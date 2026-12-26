import type { ContactValues } from "@/lib/contact";

type Signal = { reason: string; points: number; test: RegExp };

/**
 * Typical signs of a sales pitch or link spam. A sign that a real client could
 * also show (finding us online, or asking about SEO) isn't enough on its own.
 */
const signals: Signal[] = [
  { reason: "link code", points: 2, test: /<a\s|\[url[=\]]/i },
  { reason: "backlinks or guest posts", points: 2, test: /\bback-?links?\b|\bguest[\s-]?(?:posts?|posting|blogging)\b|\blink building\b/i },
  { reason: "mailing list wording", points: 2, test: /\bunsubscribe\b|\bopt[\s-]?out\b/i },
  {
    reason: "sells leads, rankings or traffic",
    points: 2,
    test: /\b(?:we|i)(?: can|'ll| will)? (?:help you )?(?:rank|boost|increase|improve|grow|get) your (?:website|site|traffic|rankings?|seo|google|sales|leads)\b|\b(?:targeted|qualified) (?:leads|traffic|visitors)\b/i,
  },
  {
    reason: "comments on your website",
    points: 1,
    test: /\b(?:came across|found|visited|reviewed|checked|looking at|was on|noticed)(?: that)? your (?:website|site|web ?page)\b|\bundanova\.com\b/i,
  },
  {
    reason: "offers SEO, design or marketing services",
    points: 1,
    test: /\b(?:we|i) (?:can )?(?:offer|provide|speciali[sz]e in)\b[^.\n]{0,60}\b(?:seo|web ?(?:site )?design|web development|marketing|traffic|lead generation)\b|\b(?:we are|we're|i am|i'm) an? (?:[\w-]+ ){0,2}(?:seo|web design|web development|digital marketing)\b/i,
  },
  { reason: "SEO wording", points: 1, test: /\bseo\b|\b(?:first|top|1st) (?:page|spot|position) (?:of|on|in) google\b|\bgoogle rankings?\b/i },
];

const LINK = /https?:\/\/|\bwww\./gi;

/**
 * Reasons an inquiry looks like spam, or an empty list if it seems fine. Only
 * used to label the email: nothing is ever thrown away because of it.
 */
export function spamReasons({ name, organisation, message }: ContactValues): string[] {
  const text = `${name}\n${organisation}\n${message}`.replace(/\u2019/g, "'");
  const found = signals.filter((s) => s.test.test(text));
  const links = text.match(LINK)?.length ?? 0;
  let points = found.reduce((sum, s) => sum + s.points, 0);
  const reasons = found.map((s) => s.reason);
  if (links >= 3) {
    points += 2;
    reasons.push(`${links} links`);
  }
  return points >= 2 ? reasons : [];
}
