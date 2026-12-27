import { useLocation } from 'react-router-dom';
import SeoPage from './SeoPage';
import SeoAltPage from './SeoAltPage';
import { siteHref } from './studioLinks';

const related = [
  ['/blog', 'Blog'],
  ['/loom-alternative', 'Loom Alternative'],
  ['/screen-studio-alternative', 'Screen Studio Alternative'],
  ['/cap-alternative', 'Cap Alternative'],
  ['/free-chrome-extension', 'Free Chrome Recorder'],
];

const article = '/blog/when-ai-gets-you-to-working-too-fast';

export default function BlogIndex({ alt = false } = {}) {
  const { pathname } = useLocation();
  if (alt) {
    return (
      <SeoAltPage
        title="Simple Screen Recorder Blog — Notes from Building a Chrome Screen Recorder"
        kicker="Notes"
        heading="Notes from building a screen recorder"
        intro="Field notes on user trust, systems thinking, product lifecycle, and shipping software in the age of AI coding assistants."
        editorial
        demo={false}
        currentHref="/studio/blog"
        related={related}
      >
        <section className="st-wrap st-alt-posts">
          <article data-reveal="">
            <p className="st-seo-meta-line">July 2, 2026 · 6 min read</p>
            <h2>
              <a href={siteHref(pathname, article)}>When AI Gets You to “Working” Too Fast</a>
            </h2>
            <p>
              A camera overlay feature taught me when to stop patching, write down the constraints, and rebuild.
            </p>
            <a className="st-seo-read" href={siteHref(pathname, article)}>
              Read the note
            </a>
          </article>
        </section>
      </SeoAltPage>
    );
  }
  return (
    <SeoPage
      title="Simple Screen Recorder Blog — Notes from Building a Chrome Screen Recorder"
      kicker="FIELD NOTES"
      heading="Notes from building a screen recorder"
      intro="Field notes on user trust, systems thinking, product lifecycle, and shipping software in the age of AI coding assistants."
      related={related}
      editorial
      demoAfter
    >
      <section className="st-wrap st-loom-block st-seo-posts">
        <article data-reveal="">
          <p className="st-seo-meta-line">July 2, 2026 • 6 min read</p>
          <h2>
            <a href={siteHref(pathname, article)}>When AI Gets You to “Working” Too Fast</a>
          </h2>
          <p>
            A camera overlay feature taught me when to stop patching, write down the constraints, and rebuild.
            Why rollbacks and specifications matter more than another "fix this" prompt.
          </p>
          <a className="st-seo-read" href={siteHref(pathname, article)}>
            Read Article
          </a>
        </article>
      </section>
    </SeoPage>
  );
}
