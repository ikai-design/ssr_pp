import { useEffect, useRef, useState } from 'react';

/**
 * Muted looping video that costs nothing until it matters (SPEC §5.1).
 *
 * - `src` is assigned only when `active`, within 200px of the viewport, and after window `load`.
 * - Plays only while `active`, ≥ 25% visible and the tab is visible; pauses otherwise.
 * - Reduced motion: never autoplays. Native controls are shown and `preload="none"`
 *   means no bytes are fetched until the user presses play.
 * - On error, falls back to the poster image so the layout stays put.
 * SSR-safe: `window` / `document` are touched only inside effects.
 */
export function LazyVideo({ src, poster, label, aspectRatio = '16 / 9', active = true, className = '' }) {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const [pageLoaded, setPageLoaded] = useState(false);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [docVisible, setDocVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  // Window load
  useEffect(() => {
    const onLoad = () => setPageLoaded(true);
    if (document.readyState === 'complete') {
      const id = window.setTimeout(onLoad, 0);
      return () => window.clearTimeout(id);
    }
    window.addEventListener('load', onLoad, { once: true });
    return () => window.removeEventListener('load', onLoad);
  }, []);

  // Reduced motion (live)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Document visibility
  useEffect(() => {
    const update = () => setDocVisible(document.visibilityState === 'visible');
    update();
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  // Proximity (load) and visibility (play)
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      const id = window.setTimeout(() => {
        setNear(true);
        setVisible(true);
      }, 0);
      return () => window.clearTimeout(id);
    }
    const nearObs = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '200px' });
    const visObs = new IntersectionObserver(([e]) => setVisible(e.intersectionRatio >= 0.25), { threshold: [0, 0.25, 0.5] });
    nearObs.observe(el);
    visObs.observe(el);
    return () => {
      nearObs.disconnect();
      visObs.disconnect();
    };
  }, []);

  // Assign src once (sticky). Adjusting state during render is React's
  // recommended pattern for state derived from other state.
  if (!loaded && active && near && pageLoaded) setLoaded(true);

  // Play / pause
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !loaded || failed) return;
    if (!reduced && active && visible && docVisible) {
      const p = v.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } else if (!v.paused && (!reduced || !active || !docVisible)) {
      // In reduced motion the user drives playback; only stop it when the tab is switched away.
      v.pause();
    }
  }, [loaded, failed, reduced, active, visible, docVisible]);

  return (
    <div ref={wrapRef} className={`h-video${className ? ` ${className}` : ''}`} style={{ aspectRatio }}>
      {failed ? (
        <img src={poster} alt="" />
      ) : (
        <video
          ref={videoRef}
          src={loaded ? src : undefined}
          poster={poster}
          aria-label={label}
          muted
          loop
          playsInline
          preload="none"
          controls={reduced}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
