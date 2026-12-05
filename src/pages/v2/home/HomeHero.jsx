import { ArrowRight, ZoomIn } from 'lucide-react';
import { CHROME_WEB_STORE_URL } from '../../../config';
import { ChromeIcon } from './ChromeIcon';
import { ProofLine } from './ProofLine';

/** Homepage hero (SPEC §5.3). H1 and subhead text must stay identical (SEO). */
export function HomeHero() {
  return (
    <section className="h-hero" aria-labelledby="hero-title">
      <div className="h-container">
        <p className="h-pill">
          <span className="h-rec-dot" aria-hidden="true" />
          <b>New</b> Webcam overlay and 4K export
        </p>
        <h1 id="hero-title" className="h-hero__title">
          Free screen recorder for Chrome with{' '}
          <span className="h-nowrap">
            <span className="h-chip">
              <ZoomIn aria-hidden="true" />
              automatic zoom
            </span>
            .
          </span>
        </h1>
        <p className="h-hero__sub">
          Every click becomes a smooth zoom. Add your webcam, trim, and export an MP4 — no watermark, no account, nothing uploaded.
        </p>
        <div className="h-hero__actions">
          <a
            href={CHROME_WEB_STORE_URL}
            target="_blank"
            rel="noreferrer"
            className="h-btn h-btn--primary"
            data-analytics-id="hero-add-to-chrome"
          >
            <ChromeIcon />
            Add to Chrome — free
          </a>
          <a href="#features" className="h-btn h-btn--ghost" data-analytics-id="hero-see-features">
            See what it does
            <ArrowRight aria-hidden="true" size={18} />
          </a>
        </div>
        <ProofLine />
        <p className="h-hero__platforms">Works on Windows, macOS, Linux and ChromeOS</p>
        {/* T6: <HeroDemoTabs /> replaces this placeholder */}
        <div className="h-stage" />
      </div>
    </section>
  );
}
