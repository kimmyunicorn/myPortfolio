import { useEffect, useRef, useState } from 'react';
import { portrait, srcSet, asset } from '../../config/assets.js';
import { site } from '../../config/site.js';
import { usePointerParallax, usePrefersReducedMotion } from '../../hooks/motion.js';
import { SakuraOutline } from '../sakura/Sakura.jsx';
import Typewriter from '../ui/Typewriter.jsx';
import './hero.css';

const SIZES = '(max-width: 760px) 92vw, 44vw';

// Larger sakura doodles that sway around the hero: [left %, top %, size px, delay s]
const BLOOMS = [
  [6, 10, 70, 0],
  [44, 6, 46, 1.2],
  [90, 14, 84, 0.6],
  [34, 62, 54, 2.1],
  [93, 66, 58, 1.6],
  [70, 86, 40, 0.9],
];

export default function Hero() {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);
  const reduced = usePrefersReducedMotion();
  usePointerParallax(ref);

  // Start the entrance once fonts are in (avoids the name re-flowing mid-animation).
  useEffect(() => {
    let done = false;
    const go = () => !done && ((done = true), setReady(true));
    const t = setTimeout(go, 900);
    document.fonts?.ready.then(go);
    return () => clearTimeout(t);
  }, []);

  // Gentle depth drift on scroll.
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      el.style.setProperty('--hs', Math.min(1, Math.max(0, window.scrollY / el.offsetHeight)).toFixed(4));
    };
    const onScroll = () => !frame && (frame = requestAnimationFrame(update));
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  const opts = { local: portrait.local };

  return (
    <section id="home" ref={ref} className={`hero ${ready ? 'is-ready' : ''}`} aria-labelledby="hero-title">
      <div className="hero__stage">
        <div className="hero__blooms" aria-hidden="true">
          {BLOOMS.map(([x, y, s, d], i) => (
            <span key={i} style={{ left: `${x}%`, top: `${y}%` }}>
              <SakuraOutline size={s} className="sway" style={{ '--sway-delay': `${-d}s` }} />
            </span>
          ))}
        </div>

        {/* Name sits behind the portrait */}
        <h1 id="hero-title" className="hero__name">
          <span className="hero__line hero__line--1">
            <span>
              {/* A straight, hand-drawn K (the curly font's K bends too much) */}
              <span className="visually-hidden">K</span>
              <svg className="hero__k" viewBox="0 0 60 100" aria-hidden="true" focusable="false">
                <path d="M14 8 L14 92 M50 10 L16 56 M27 42 L52 90" />
              </svg>
              imberly
            </span>
          </span>
          <span className="hero__line hero__line--2">
            <span>Camañero</span>
          </span>
        </h1>

        <picture className="hero__portrait">
          {portrait.formats.map((f) => (
            <source key={f} type={`image/${f}`} srcSet={srcSet(portrait.key, portrait.widths, f, opts)} sizes={SIZES} />
          ))}
          <img
            src={asset(`${portrait.key}-1000.webp`, opts)}
            width={portrait.width}
            height={portrait.height}
            alt={portrait.alt}
            fetchpriority="high"
            decoding="async"
          />
        </picture>
      </div>

      <div className="hero__intro">
        <ul className="hero__roles" aria-label="Roles">
          {site.roles.map((r, i) => (
            <li key={r} className={`pill ${i === 0 ? 'pill--pink' : ''}`}>
              {r}
            </li>
          ))}
        </ul>
        <p className="hero__tagline">
          <Typewriter text={site.tagline} start={ready} delay={1300} />
        </p>
        <div className="hero__ctas">
          <a className="btn" href="#projects">
            Explore my work
          </a>
          <a className="btn btn--ghost" href="#about">
            About me
          </a>
          <a className="btn btn--ghost" href="#contact">
            Contact
          </a>
        </div>
      </div>
    </section>
  );
}
