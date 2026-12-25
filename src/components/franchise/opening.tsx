import { useEffect, useState, type ReactNode } from 'react';
import { franchise } from '@/data/season-utils';

export function CinematicOpening({ children }: { children: ReactNode }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) {
      setShow(false);
      return;
    }
    const timer = window.setTimeout(() => setShow(false), 2500);
    const stop = () => { if (motion.matches) setShow(false); };
    motion.addEventListener('change', stop);
    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener('change', stop);
    };
  }, []);

  return <>
    {show && <div className="cinematic-opening" role="region" aria-label="Terai Tigers opening">
      <div className="opening-beam" aria-hidden="true" />
      <div className="opening-pride">
        <span className="eyebrow">ONE TEAM. ONE PRIDE.</span>
        {franchise.logo && <img src={franchise.logo} alt="Terai Tigers" width={160} height={160} />}
        <p className="opening-title">TERAI <span>TIGERS</span></p>
        <p className="opening-tagline">UNLEASH THE TIGER.</p>
        <div className="opening-line" aria-hidden="true" />
      </div>
      <button className="opening-skip" onClick={() => setShow(false)}>Skip opening →</button>
    </div>}
    <div className="opening-page" inert={show}>{children}</div>
  </>;
}