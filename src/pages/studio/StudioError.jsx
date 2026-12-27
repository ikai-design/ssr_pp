import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowLeft, Pause, Play, RotateCcw } from 'lucide-react';
import { Header, Footer } from './Shared';
import { homeHref } from './studioLinks';
import './studio.css';
import './internal.css';

export default function StudioError({ server = false }) {
  const { pathname } = useLocation();
  const duration = server ? 300 : 244;
  const [time, seek] = useState(duration);
  const [playing, play] = useState(false);
  useEffect(() => {
    const previous = document.title;
    document.title = server
      ? 'Server error | Simple Screen Recorder'
      : 'Page not found (404) | Simple Screen Recorder';
    return () => {
      document.title = previous;
    };
  }, [server]);
  useEffect(() => {
    if (!playing || time === duration) return;
    const id = setInterval(() => seek((t) => Math.min(t + 1, duration)), 1000);
    return () => clearInterval(id);
  }, [playing, duration, time]);
  const running = playing && time < duration;
  return (
    <div className="studio st-internal">
      <Header />
      <main className="st-error">
        <div className="st-time">
          <output aria-live="off">
            {[Math.floor(time / 60), time % 60].map((n) => String(n).padStart(2, '0')).join(':')}
          </output>
          <div>
            <button
              aria-label={running ? 'Pause' : 'Play'}
              onClick={() => {
                if (time === duration) seek(0);
                play(!running);
              }}
            >
              {running ? <Pause /> : <Play />}
            </button>
            <input
              aria-label="Timeline in seconds"
              type="range"
              min="0"
              max={duration}
              value={time}
              onChange={(e) => {
                play(false);
                seek(+e.target.value);
              }}
            />
            <button
              aria-label="Reset timeline"
              onClick={() => {
                play(false);
                seek(duration);
              }}
            >
              <RotateCcw />
            </button>
          </div>
        </div>
        <small>Error {server ? '500' : '404'}</small>
        <h1>{server ? 'Playback interrupted.' : 'This frame is missing.'}</h1>
        <p>
          {server
            ? 'The server couldn’t load this page. Please try again.'
            : 'The page you’re looking for may have moved or been deleted.'}
        </p>
        <div className="st-actions">
          <a className="st-small" href={homeHref(pathname)}>
            <ArrowLeft size={16} />
            Back to home
          </a>
          {server && (
            <button onClick={() => window.location.reload()}>
              <RotateCcw size={16} />
              Try again
            </button>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
