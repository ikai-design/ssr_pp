import { useEffect, useRef, useState } from 'react';
import poster from './presenter.jpg';
import src from './presenter.mp4';

export default function Presenter({ className, alt = '', active = true, decorative = false, ...rest }) {
  const ref = useRef(null);
  const [reduce, setReduce] = useState(
    () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(true);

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
  }, [reduce, failed]);

  const play = active && visible && !reduce && !failed;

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
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
      aria-hidden={decorative || !alt ? true : undefined}
      aria-label={!decorative && alt ? alt : undefined}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
