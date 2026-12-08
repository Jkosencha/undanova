'use client';

/**
 * UndaNova "dive into the screen" hero.
 * Same animation as the approved demo: letters rise in, the nova dot pops and glows,
 * then on scroll the background drifts, the wordmark lifts and fades, and the laptop
 * zooms until its screen fills the window and becomes the teal page with the headline.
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
  /** Optional short muted screen recording of your projects, plays on the laptop screen */
  reelSrc?: string;
  /** Height of your fixed navigation bar in px */
  navHeight?: number;
  ctaHref?: string;
  workHref?: string;
};

const SITES: [string, string][] = [
  ['#1f5a73', '#8fb3c4'],
  ['#efefef', '#153a4c'],
  ['#2b3b46', '#c9a96e'],
  ['#3d6f84', '#ffffff'],
  ['#153a4c', '#8fb3c4'],
  ['#5c4b63', '#e5d6e0'],
];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export default function DiveHero({
  bgSrc = '/hero/bg.jpg',
  reelSrc,
  navHeight = 72,
  ctaHref = '/contact',
  workHref = '/work',
}: Props) {
  const diveRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLParagraphElement>(null);
  const laptopRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const reelRef = useRef<HTMLDivElement>(null);
  const finalRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const dive = diveRef.current, scene = sceneRef.current, bg = bgRef.current, word = wordRef.current;
    const laptop = laptopRef.current, screen = screenRef.current, reel = reelRef.current;
    const fin = finalRef.current, cue = cueRef.current;
    if (!dive || !scene || !bg || !word || !laptop || !screen || !reel || !fin || !cue) return;

    let m: { dx: number; dy: number; zoom: number; H: number } | null = null;
    let ticking = false;

    const frame = () => {
      ticking = false;
      if (!m) return;
      const top = dive.getBoundingClientRect().top;
      const p = clamp(-top / (dive.offsetHeight - window.innerHeight));
      const z = ease(clamp((p - 0.1) / 0.65));

      bg.style.transform = `translateY(${-p * 6}%) scale(${1 + p * 0.12})`;
      word.style.transform = `translateY(${-p * m.H * 0.55}px) scale(${1 + p * 0.15})`;
      word.style.opacity = String(clamp(1 - p * 2.2));
      const drift = (1 - z) * -p * m.H * 0.25;
      laptop.style.transform = `translate(${m.dx * z}px, ${m.dy * z + drift}px) scale(${Math.exp(Math.log(m.zoom) * z)})`;
      reel.style.opacity = String(clamp(1 - (p - 0.38) * 5));
      const f = clamp((p - 0.74) * 6);
      fin.style.opacity = String(f);
      fin.style.transform = `translateY(${(1 - f) * 30}px)`;
      fin.style.pointerEvents = p > 0.8 ? 'auto' : 'none';
      cue.style.opacity = String(clamp(1 - p * 8));
    };

    const measure = () => {
      laptop.style.transform = 'none';
      const S = scene.getBoundingClientRect();
      const L = laptop.getBoundingClientRect();
      const r = screen.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      laptop.style.transformOrigin = `${cx - L.left}px ${cy - L.top}px`;
      m = {
        dx: S.left + S.width / 2 - cx,
        dy: S.top + S.height / 2 - cy,
        zoom: Math.max(S.width / r.width, S.height / r.height) * 1.06,
        H: S.height,
      };
      frame();
    };

    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(frame); }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(scene);
    document.fonts?.ready.then(measure);
    measure();

    return () => {
      window.removeEventListener('scroll', onScroll);
      ro.disconnect();
    };
  }, []);

  return (
    <section ref={diveRef} className={styles.dive} style={{ '--nav': `${navHeight}px` } as CSSProperties}>
      <div ref={sceneRef} className={styles.scene}>
        <div ref={bgRef} className={styles.bg} aria-hidden="true">
          <Image src={bgSrc} alt="" fill priority sizes="100vw" className={styles.bgImg} />
        </div>
        <div className={styles.tint} aria-hidden="true" />

        <p ref={wordRef} className={styles.word} aria-label="UndaNova">
          {'UndaNova'.split('').map((c, i) => (
            <span key={i} aria-hidden="true" style={{ animationDelay: `${0.15 + i * 0.07}s` }}>{c}</span>
          ))}
          <span className={styles.dot} aria-hidden="true" />
        </p>

        <div ref={laptopRef} className={styles.laptop} aria-hidden="true">
          <div className={styles.lid}>
            <div ref={screenRef} className={styles.screen}>
              {reelSrc ? (
                <div ref={reelRef} className={styles.reelVideo}>
                  <video src={reelSrc} autoPlay muted loop playsInline preload="metadata" />
                </div>
              ) : (
                <div ref={reelRef} className={styles.reel}>
                  {[...SITES, ...SITES].map(([c, a], i) => {
                    const light = c === '#efefef';
                    return (
                      <div key={i} className={styles.site} style={{ '--c': c, '--a': a } as CSSProperties}>
                        <div className={styles.bar}><i /><i /><i /></div>
                        <div className={styles.body}>
                          <div className={styles.h} style={light ? { background: '#153a4c' } : undefined} />
                          <div className={styles.s} style={light ? { background: '#9aa8ae' } : undefined} />
                          <div className={styles.b} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
          <div className={styles.base} />
        </div>

        <div ref={finalRef} className={styles.final}>
          {/* Network behind the text; fades in with this layer */}
          <NetBackground className="-z-10" />
          <div className={styles.wrap}>
            <p className={styles.label}>UndaNova Digital Labs</p>
            <h1>We build what’s next.</h1>
            <p className={styles.intro}>
              We design and develop digital solutions that help businesses and organizations work smarter,
              operate better and move forward with technology.
            </p>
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
