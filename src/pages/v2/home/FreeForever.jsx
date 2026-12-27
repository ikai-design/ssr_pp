import { Check, X } from 'lucide-react';
import { CHROME_WEB_STORE_URL } from '../../../config';
import { ChromeIcon } from './ChromeIcon';

// Copy: PRD §6.2 (free.*) — NEEDS APPROVAL, see risk R1 / C7. "system audio" depends on C9.
const FREE_GET = [
  'Auto zoom on every click',
  'Webcam, mic and system audio',
  'Timeline editor and crop',
  'MP4 export up to 4K',
  'On-device recordings library',
];
const FREE_NOT_GET = ['Watermark', 'Account or sign-up', 'Cloud upload', 'Time-limited trial'];

/** "Free, forever" promise (SPEC §5.7). */
export function FreeForever() {
  return (
    <section id="free" className="h-section h-free-section" aria-labelledby="free-title">
      <div className="h-container">
        <div className="h-center">
          <p className="h-label">[04] Pricing</p>
          <h2 id="free-title" className="h-h2">
            Free. <mark>Forever.</mark> No catch.
          </h2>
          <p className="h-lead">
            Recording, editing and MP4 export are free — no trial, no watermark to pay off. An independent tool made by one
            product designer.
          </p>
        </div>

        <div className="h-free">
          <div className="h-free__price">
            <p className="h-free__amount">
              $0<small>/ forever</small>
            </p>
            <p className="h-free__deal">Install it, record, export. That&apos;s the whole deal.</p>
            <a
              href={CHROME_WEB_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="h-btn h-btn--primary"
              data-analytics-id="free-add-to-chrome"
            >
              <ChromeIcon />
              Add to Chrome — free
            </a>
          </div>
          <div>
            <h3 className="h-label">What you get</h3>
            <ul className="h-free__list">
              {FREE_GET.map((item) => (
                <li key={item}>
                  <Check aria-hidden="true" size={20} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="h-label">What you won&apos;t get</h3>
            <ul className="h-free__list h-free__list--not">
              {FREE_NOT_GET.map((item) => (
                <li key={item}>
                  <X aria-hidden="true" size={20} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
