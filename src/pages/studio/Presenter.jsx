import { useEffect, useRef, useState } from 'react';
import src from './presenter.mp4';

const poster = '/studio/presenter.jpg';

export default function Presenter({ className, alt = '', active = true, decorative = false, ...rest }) {
  const ref = useRef(null);
  const [reduce, setReduce] = useState(
    () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(true);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduce(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.15,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduce, failed, live]);

  useEffect(() => {
    if (reduce) return;
    let idle = 0;
    let timer = 0;
    const start = () => setLive(true);
    if (typeof requestIdleCallback === 'function') idle = requestIdleCallback(start, { timeout: 900 });
    else timer = setTimeout(start, 280);
    return () => {
      if (idle && typeof cancelIdleCallback === 'function') cancelIdleCallback(idle);
      if (timer) clearTimeout(timer);
    };
  }, [reduce]);

  const play = live && active && visible && !reduce && !failed;

  useEffect(() => {
    const video = ref.current;
    if (!video || video.tagName !== 'VIDEO') return;
    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;
    if (play) {
      const attempt = video.play();
      if (attempt?.catch) attempt.catch(() => {});
    } else {
      video.pause();
    }
  }, [play]);

  if (reduce || failed) {
    return (
      <img
        ref={ref}
        className={className}
        src={poster}
        alt={decorative ? '' : alt}
        aria-hidden={decorative || undefined}
        {...rest}
      />
    );
  }

  return (
    <video
      ref={ref}
      className={className}
      src={live ? src : undefined}
      poster={poster}
      muted
      loop
      playsInline
      preload={live ? 'metadata' : 'none'}
      disablePictureInPicture
      aria-hidden={decorative || !alt ? true : undefined}
      aria-label={!decorative && alt ? alt : undefined}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
