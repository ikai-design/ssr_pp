import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Plus } from 'lucide-react';
import {
  CHROME_WEB_STORE_URL,
  LEGAL_ENTITY_PLACEHOLDER,
  ORGANIZATION_POSTAL,
  SITE_HOME_URL,
  SITE_PUBLIC_ORIGIN,
} from '../../config';
import { useCanonicalLink } from '../../hooks/useCanonicalLink';
import { buildLandingJsonLd } from '../../seo/landingJsonLd';
import { Header, Footer, Install, EndMark } from './Shared';
import presenterPoster from './presenter.jpg';
import Editor from './Editor';
import Setup from './Setup';
import HomeReviews from './HomeReviews';
import HomeReviewsVariant, { ReviewsVariantBar } from './HomeReviewsVariants';
import { STUDIO_FAQ_ITEMS } from './homeFaq';
import { siteHref } from './studioLinks';
import { travel } from './transition';
import './studio.css';
import './motion.css';

const HOME_TITLE = 'Free Screen Recorder for Chrome with Auto Zoom | Simple Screen Recorder';

export default function StudioPreview({ reviewsVariant, makerVariant } = {}) {
  const { pathname } = useLocation();
  const publicHome = pathname === '/';
  const [camera, setCamera] = useState(true);
  const [mic, setMic] = useState(true);
  const root = useRef(null);
  const editor = useRef(null);
  const cancel = useRef(null);
  useCanonicalLink(publicHome ? SITE_HOME_URL || undefined : undefined);
  useEffect(() => {
    if (!publicHome) return;
    const previous = document.title;
    document.title = HOME_TITLE;
    return () => {
      document.title = previous;
    };
  }, [publicHome]);
  useEffect(() => {
    if (!publicHome || !SITE_PUBLIC_ORIGIN) return;
    const id = 'landing-json-ld';
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = id;
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(
      buildLandingJsonLd({
        siteOrigin: SITE_PUBLIC_ORIGIN,
        storeUrl: CHROME_WEB_STORE_URL,
        publisherName: LEGAL_ENTITY_PLACEHOLDER,
        ...ORGANIZATION_POSTAL,
        faqItems: STUDIO_FAQ_ITEMS,
      }),
    );
    return () => {
      el?.remove();
    };
  }, [publicHome]);
  useEffect(() => () => cancel.current?.(), []);
  useLayoutEffect(() => {
    const node = root.current;
    if (!node) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.dataset.motion = 'reduce';
      return;
    }
    node.dataset.motion = 'ready';
    const items = [...node.querySelectorAll('[data-reveal]')];
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => {
        item.dataset.reveal = 'in';
      });
      return;
    }
    const reveal = (item) => {
      item.dataset.reveal = 'in';
    };
    const passed = (item) => item.getBoundingClientRect().top < innerHeight;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting && entry.boundingClientRect.top >= innerHeight) continue;
          reveal(entry.target);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.01 },
    );
    const catchUp = () => {
      items.forEach((item) => {
        if (item.dataset.reveal === 'in' || !passed(item)) return;
        reveal(item);
        observer.unobserve(item);
      });
    };
    items.forEach((item) => observer.observe(item));
    catchUp();
    addEventListener('scroll', catchUp, { passive: true });
    addEventListener('hashchange', catchUp);
    return () => {
      observer.disconnect();
      removeEventListener('scroll', catchUp);
      removeEventListener('hashchange', catchUp);
    };
  }, []);
  function start(source, delay) {
    editor.current.prepare(source);
    cancel.current = travel(root.current, true, () => editor.current.begin(delay));
  }
  function back(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    editor.current.pause();
    cancel.current = travel(root.current, false, () => {});
  }
  return (
    <div
      ref={root}
      className="studio"
      id="top"
      data-studio-title={reviewsVariant ? `Studio reviews ${reviewsVariant}` : undefined}
    >
      {reviewsVariant ? <ReviewsVariantBar current={reviewsVariant} maker={makerVariant} /> : null}
      <main>
        <div className="st-hero">
          <Header />
          <h1>
            Screen recordings,
            <br />
            beautiful by default.
          </h1>
          <p>
            Record your screen and webcam in Chrome.
            <br className="st-wide" /> Auto zoom, a built-in editor and watermark-free MP4s.
          </p>
          <Install />
          <Setup {...{ camera, setCamera, mic, setMic, start }} />
          <small>Demo only · Your camera and microphone stay off</small>
        </div>
        <section className="st-edit" data-reveal="">
          <div className="st-wrap">
            <div className="st-intro" data-reveal="">
              <h2>
                Every click
                <br />
                has a close-up.
              </h2>
              <p>
                On supported pages, clicks become zooms you can edit. Play the sample, adjust the zoom and
                give the frame your own look.
              </p>
            </div>
            <div data-reveal="">
              <Editor ref={editor} previewOnHover {...{ camera, setCamera, mic }} />
            </div>
            <a href="#demo" onClick={back} data-reveal="">
              Back to recording setup <ArrowDown size={16} />
            </a>
          </div>
        </section>
        <div className="st-wrap">
          <section id="privacy">
            <div className="st-library" aria-hidden="true" data-reveal="">
              <div data-bg="2">
                <img loading="lazy" src="/v2/home/use-client-handoff.jpg" alt="" />
              </div>
              <div data-bg="1">
                <img loading="lazy" src="/v2/home/use-bug-repro.jpg" alt="" />
              </div>
              <div data-bg="0">
                <div className="st-cover">The Alps</div>
                <img src={presenterPoster} alt="" />
                <span>00:12</span>
              </div>
            </div>
            <div data-reveal="">
              <h2>
                Saved here.
                <br />
                Shared by you.
              </h2>
              <p>
                Reopen a take from your local library, trim the quiet bits and export up to 4K. Nothing leaves
                your device until you share it. You decide who sees the file.
              </p>
              <a href={siteHref(pathname, '/privacy')}>
                Read the privacy policy <ArrowUpRight size={16} />
              </a>
            </div>
          </section>
          {reviewsVariant && reviewsVariant !== 'left' ? (
            <HomeReviewsVariant variant={reviewsVariant} maker={makerVariant} />
          ) : (
            <HomeReviews />
          )}
          <section id="faq">
            <h2 data-reveal="">Questions</h2>
            <div data-reveal="">
              {STUDIO_FAQ_ITEMS.map(({ question, answer }) => (
                <details key={question}>
                  <summary>
                    {question}
                    <Plus size={19} />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
        <section className="st-end">
          <EndMark />
          <h2 data-reveal="">Ready for a take?</h2>
          <div data-reveal="">
            <Install />
          </div>
          <p data-reveal="">No account. No watermark.</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
