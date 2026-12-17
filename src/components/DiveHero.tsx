'use client';

/**
 * UndaNova "code writes the homepage" hero.
 * Same animation as the approved demo:
 * 1. The wordmark letters rise in and the nova dot pops and glows.
 * 2. On the laptop, an editor types the homepage code in a loop (type, hold, clear, retype), and the
 *    preview fills in live with the same text. Scrolling finishes the page instantly.
 * 3. The split (code | page) stays until the visitor scrolls. Scrolling slides the editor away and the
 *    page widens to fill the screen; scrolling back up restores the split.
 * 4. Further scroll: the background drifts, the wordmark lifts and fades, and the laptop zooms until
 *    its screen fills the window. The small page then hands over to the real, full-size text.
 *
 * Site change to the demo: the preview on the screen is the real page laid out at the window's size and
 * scaled down onto the screen, so the zoom lands it exactly on the full-size text; the two swap the
 * moment the zoom ends (no gap, no slide), which makes the zoom read as entering that page.
 *
 * Put the section that follows this hero on background #153A4C so the hand-off is seamless.
 */

import Image from 'next/image';
import { useEffect, useRef, type CSSProperties } from 'react';
import styles from './DiveHero.module.css';
import { NetBackground } from './backgrounds/net';

type Props = {
  /** Background photo WITHOUT the laptop in it, e.g. /hero/bg.jpg */
  bgSrc?: string;
  /** Height of your fixed navigation bar in px */
  navHeight?: number;
  ctaHref?: string;
  workHref?: string;
};

const LABEL = 'UndaNova Digital Labs';
const TITLE = 'We build what’s next.';
const INTRO =
  'We design and develop digital solutions that help businesses and organizations work smarter, operate better and move forward with technology.';

type Target = 'lab' | 'tit' | 'int' | 'b1' | 'b2';
type Tok = [text: string, cls: string, target?: Target];

// The code shown in the editor. Text tokens with a target appear live in the preview as they are typed.
const TOKENS: Tok[] = [
  ['export default function ', 'k'], ['Home', 'f'], ['() {\n  ', ''], ['return', 'k'], [' (\n    ', ''],
  ['<', 'c'], ['Hero', 't'], ['>', 'c'], ['\n      ', ''],
  ['<', 'c'], ['Label', 't'], ['>', 'c'], [LABEL, 'x', 'lab'], ['</', 'c'], ['Label', 't'], ['>', 'c'], ['\n      ', ''],
  ['<', 'c'], ['Title', 't'], ['>', 'c'], [TITLE, 'x', 'tit'], ['</', 'c'], ['Title', 't'], ['>', 'c'], ['\n      ', ''],
  ['<', 'c'], ['Intro', 't'], ['>', 'c'],
  ['\n        We design and develop digital\n        solutions that help businesses\n        and organizations work smarter,\n        operate better and move forward\n        with technology.', 'x', 'int'],
  ['\n      ', ''], ['</', 'c'], ['Intro', 't'], ['>', 'c'], ['\n      ', ''],
  ['<', 'c'], ['Button ', 't'], ['primary', 'a'], ['>', 'c'], ['Start a project', 'x', 'b1'], ['</', 'c'], ['Button', 't'], ['>', 'c'], ['\n      ', ''],
  ['<', 'c'], ['Button', 't'], ['>', 'c'], ['See our work', 'x', 'b2'], ['</', 'c'], ['Button', 't'], ['>', 'c'], ['\n    ', ''],
  ['</', 'c'], ['Hero', 't'], ['>', 'c'], ['\n  );\n}', ''],
];
const FULL = TOKENS.map((t) => t[0]).join('');
const STOPS: number[] = [];
for (let i = 0; i < FULL.length; i++) if (!/\s/.test(FULL[i])) STOPS.push(i + 1);

const START_DELAY_MS = 1500;      // wait for the wordmark intro
const CHARS_PER_SEC = 95;         // normal typing speed (spaces are free)
const FAST_CHARS_PER_SEC = 900;   // once the visitor starts scrolling
const ERASE_CHARS_PER_SEC = 420;  // clearing before it types again
const HOLD_MS = 2600;             // how long the finished page stays before rewriting
const PAUSE_MS = 500;             // empty pause before typing again

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const esc = (x: string) => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export default function DiveHero({ bgSrc = '/hero/bg.jpg', navHeight = 72, ctaHref = '/contact', workHref = '/work' }: Props) {
  const diveRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLParagraphElement>(null);
  const laptopRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const ideRef = useRef<HTMLDivElement>(null);
  const codeRef = useRef<HTMLPreElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const edRef = useRef<HTMLDivElement>(null);
  const pvRef = useRef<HTMLDivElement>(null);
  const pvinRef = useRef<HTMLDivElement>(null);
  const finalRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const active = useRef(false); // true while the visitor has scrolled into the sequence

  // Typing: the editor writes the page in a loop, the preview fills in live
  useEffect(() => {
    const code = codeRef.current, status = statusRef.current, ide = ideRef.current, pvin = pvinRef.current;
    if (!code || !status || !ide || !pvin) return;
    const targets: Partial<Record<Target, HTMLElement>> = {};
    pvin.querySelectorAll<HTMLElement>('[data-t]').forEach((el) => { targets[el.dataset.t as Target] = el; });

    const typeTo = (n: number) => {
      let html = '', left = n;
      for (const [txt, cls, tg] of TOKENS) {
        const part = txt.slice(0, Math.max(0, left));
        left -= txt.length;
        if (part) html += cls ? `<span class="${styles[cls]}">${esc(part)}</span>` : esc(part);
        const el = tg && targets[tg];
        if (el) el.textContent = part.replace(/\s*\n\s*/g, ' ').trim();
      }
      code.innerHTML = html + (n < FULL.length ? `<span class="${styles.caret}"></span>` : '');
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      typeTo(FULL.length);
      status.textContent = '● built ✓';
      ide.classList.add(styles.done);
      return;
    }

    // Loop while the visitor is at the top: type -> hold -> clear -> pause -> type again.
    // Once they scroll (active), finish the page fast and hold it until they come back up.
    type State = 'wait' | 'type' | 'hold' | 'erase' | 'pause';
    const LABEL: Record<State, string> = { wait: '● writing…', type: '● writing…', hold: '● built ✓', erase: '● rewriting…', pause: '● rewriting…' };
    let state: State = 'wait', timer = START_DELAY_MS, pos = 0, shown = -1, last = performance.now(), raf = 0;

    const step = (now: number) => {
      const dt = Math.min(100, now - last);
      last = now;
      const isActive = active.current;
      if (isActive && state !== 'hold') state = 'type';
      if (state === 'wait' || state === 'pause') {
        timer -= dt;
        if (timer <= 0) state = 'type';
      } else if (state === 'type') {
        pos = Math.min(STOPS.length, pos + (dt / 1000) * (isActive ? FAST_CHARS_PER_SEC : CHARS_PER_SEC));
        if (pos >= STOPS.length) { state = 'hold'; timer = HOLD_MS; }
      } else if (state === 'hold') {
        if (isActive) timer = HOLD_MS;
        else { timer -= dt; if (timer <= 0) state = 'erase'; }
      } else if (state === 'erase') {
        pos = Math.max(0, pos - (dt / 1000) * ERASE_CHARS_PER_SEC);
        if (pos <= 0) { state = 'pause'; timer = PAUSE_MS; }
      }
      const n = STOPS[Math.floor(pos) - 1] ?? 0;
      if (n !== shown) { shown = n; typeTo(n); }
      if (status.textContent !== LABEL[state]) status.textContent = LABEL[state];
      raf = requestAnimationFrame(step);
    };

    typeTo(0);
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Scroll: parallax, zoom into the screen, hand over to the real text
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dive = diveRef.current, scene = sceneRef.current, bg = bgRef.current, word = wordRef.current;
    const laptop = laptopRef.current, screen = screenRef.current, pvin = pvinRef.current;
    const ed = edRef.current, pv = pvRef.current;
    const fin = finalRef.current, cue = cueRef.current;
    if (!dive || !scene || !bg || !word || !laptop || !screen || !pvin || !ed || !pv || !fin || !cue) return;

    let m: { dx: number; dy: number; zoom: number; H: number; W: number; rw: number; rh: number; nav: number } | null = null;
    let ticking = false;

    // The preview page sits on the screen at the window's size, scaled to fit the visible part of the
    // screen (c: 0 = split with the editor, 1 = full screen). At c = 1 its scale is exactly 1 / zoom, so
    // when the zoom ends it is the same size and position as the real page.
    const placePreview = (c: number) => {
      if (!m) return;
      const k = Math.min((((54 + 46 * c) / 100) * m.rw) / m.W, m.rh / m.H) / 1.06;
      pvin.style.transform = `translate(-50%, -50%) translateY(${(m.nav / 2) * k}px) scale(${k})`;
    };

    const frame = () => {
      ticking = false;
      if (!m) return;
      const p = clamp(-dive.getBoundingClientRect().top / (dive.offsetHeight - window.innerHeight));
      const z = ease(clamp((p - 0.1) / 0.65));
      active.current = p > 0.02;

      // Split (code | page) -> full page, tied to scroll so it reverses when scrolling back up
      const c = ease(clamp((p - 0.03) / 0.12));
      ed.style.transform = `translateX(${-100 * c}%)`;
      ed.style.opacity = String(1 - c);
      pv.style.width = `${54 + 46 * c}%`;
      placePreview(c);

      bg.style.transform = `translateY(${-p * 6}%) scale(${1 + p * 0.12})`;
      word.style.transform = `translateY(${-p * m.H * 0.55}px) scale(${1 + p * 0.15})`;
      word.style.opacity = String(clamp(1 - p * 2.2));
      const drift = (1 - z) * -p * m.H * 0.25;
      laptop.style.transform = `translate(${m.dx * z}px, ${m.dy * z + drift}px) scale(${Math.exp(Math.log(m.zoom) * z)})`;

      // The zoom lands at p = 0.75 with the preview exactly on the real page: swap them there. The real
      // page fades in over the preview, which stays solid until then (no half-transparent mix).
      const f = clamp((p - 0.75) / 0.04);
      pvin.style.opacity = f >= 1 ? '0' : '1';
      fin.style.opacity = String(f);
      fin.style.pointerEvents = p > 0.8 ? 'auto' : 'none';
      cue.style.opacity = String(clamp(1 - p * 8));
    };

    const measure = () => {
      laptop.style.transform = 'none';
      const S = scene.getBoundingClientRect(), L = laptop.getBoundingClientRect(), r = screen.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      laptop.style.transformOrigin = `${cx - L.left}px ${cy - L.top}px`;
      const nav = parseFloat(getComputedStyle(dive).getPropertyValue('--nav')) || 0;
      m = {
        dx: S.left + S.width / 2 - cx,
        dy: S.top + S.height / 2 - cy,
        zoom: Math.max(S.width / r.width, S.height / r.height) * 1.06,
        H: S.height,
        W: S.width,
        rw: r.width,
        rh: r.height,
        nav,
      };
      // Same box as the real page: the window's width, below the navigation bar.
      pvin.style.width = `${S.width}px`;
      pvin.style.height = `${S.height - nav}px`;
      if (reduce) placePreview(1);
      else frame();
    };

    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
    if (!reduce) window.addEventListener('scroll', onScroll, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(scene);
    document.fonts?.ready.then(measure);
    measure();
    return () => { window.removeEventListener('scroll', onScroll); ro.disconnect(); };
  }, []);

  return (
    <section ref={diveRef} className={styles.dive} style={{ '--nav': `${navHeight}px` } as CSSProperties}>
      <div ref={sceneRef} className={styles.scene}>
        <div ref={bgRef} className={styles.bg} aria-hidden="true">
          <Image src={bgSrc} alt="" fill priority sizes="100vw" className={styles.bgImg} />
        </div>
        <div className={styles.tint} aria-hidden="true" />

        <p ref={wordRef} className={styles.word} role="img" aria-label="UndaNova">
          {'UndaNova'.split('').map((c, i) => (
            <span key={i} aria-hidden="true" style={{ animationDelay: `${0.15 + i * 0.07}s` }}>{c}</span>
          ))}
          <span className={styles.dot} aria-hidden="true" />
        </p>

        <div ref={laptopRef} className={styles.laptop} aria-hidden="true">
          <div className={styles.lid}>
            <div ref={screenRef} className={styles.screen}>
              <div ref={ideRef} className={styles.ide}>
                <div ref={edRef} className={styles.ed}>
                  <div className={styles.tab}><i /><i /><i /><span>app/page.tsx</span></div>
                  <pre ref={codeRef} className={styles.code} />
                  <div ref={statusRef} className={styles.st}>● writing…</div>
                </div>
                <div ref={pvRef} className={styles.pv}>
                  <div ref={pvinRef} className={styles.pvin}>
                    <div className={styles.wrap}>
                      <p className={styles.label} data-t="lab" />
                      <p className={styles.title} data-t="tit" />
                      <p className={styles.intro} data-t="int" />
                      <div className={styles.btns}>
                        <span className={`${styles.btn} ${styles.fill}`} data-t="b1" />
                        <span className={styles.btn} data-t="b2" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.base} />
        </div>

        <div ref={finalRef} className={styles.final}>
          {/* Network behind the text; fades in with this layer */}
          <NetBackground className="-z-10" />
          <div className={styles.wrap}>
            <p className={styles.label}>{LABEL}</p>
            <h1 className={styles.title}>{TITLE}</h1>
            <p className={styles.intro}>{INTRO}</p>
            <div className={styles.btns}>
              <a className={`${styles.btn} ${styles.fill}`} href={ctaHref}>Start a project</a>
              <a className={styles.btn} href={workHref}>See our work</a>
            </div>
          </div>
        </div>

        <div ref={cueRef} className={styles.cue} aria-hidden="true">Scroll<i /></div>
      </div>
    </section>
  );
}
