import { CHROME_WEB_STORE_URL } from '../../../config';
import { ScrollReveal } from '../../../components/ScrollReveal';
import { ChromeIcon } from './ChromeIcon';
import { ProofLine } from './ProofLine';

/** Final dark CTA block before the footer (SPEC §5.10). Title copy: PRD closing.title — NEEDS APPROVAL. */
export function ClosingCta() {
  return (
    <section id="get-started" className="h-section h-closing-section" aria-labelledby="closing-title">
      <div className="h-container">
        <ScrollReveal>
          <div className="h-closing">
            <h2 id="closing-title" className="h-h2">
              Make your next walkthrough the one people actually <mark>follow</mark>.
            </h2>
            <a
              href={CHROME_WEB_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="h-btn h-btn--zoom"
              data-analytics-id="closing-add-to-chrome"
            >
              <ChromeIcon />
              Add to Chrome — free
            </a>
            <ProofLine variant="closing" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
