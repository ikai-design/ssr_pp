import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowDown, Check, Plus, X } from 'lucide-react';
import { Header, Footer, Install, EndMark } from './Shared';
import Editor from './Editor';
import Setup from './Setup';
import { travel } from './transition';
import { siteHref } from './studioLinks';
import './studio.css';
import './motion.css';
import './loom.css';
import './seo.css';

function Mark({ value }) {
  if (typeof value !== 'string') return value;
  const yes = value.startsWith('✓ ');
  const no = value.startsWith('✗ ');
  if (!yes && !no) return value;
  const Icon = yes ? Check : X;
  return (
    <span className={yes ? 'st-mark st-mark-yes' : 'st-mark st-mark-no'}>
      <Icon size={15} aria-hidden="true" />
      {value.slice(2)}
    </span>
  );
}

export function CompareTable({ headers, rows, ariaLabel, swipe }) {
  return (
    <>
      <div className="st-loom-table" tabIndex={0} role="region" aria-label={ariaLabel} data-reveal="">
        <table>
          <thead>
            <tr>
              {headers.map((header) => (
                <th key={header} scope="col">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]}>
                <th scope="row">{row[0]}</th>
                {row.slice(1).map((cell, i) => (
                  <td key={headers[i + 1]} data-label={headers[i + 1]}>
                    <Mark value={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {swipe && <p className="st-loom-swipe">{swipe}</p>}
    </>
  );
}

export function PointGrid({ items }) {
  return (
    <div className="st-seo-grid">
      {items.map(([tag, title, copy]) => (
        <article key={title} data-reveal="">
          {tag && <p className="st-loom-kicker">{tag}</p>}
          <h3>{title}</h3>
          <p>{copy}</p>
        </article>
      ))}
    </div>
  );
}

export function SectionIntro({ kicker, title, copy }) {
  return (
    <div className="st-loom-intro" data-reveal="">
      <div>
        {kicker && <p className="st-loom-kicker">{kicker}</p>}
        <h2>{title}</h2>
      </div>
      {copy && <p>{copy}</p>}
    </div>
  );
}

export default function SeoPage({
  title,
  kicker,
  heading,
  intro,
  secondaryHref,
  secondaryLabel,
  meta,
  faqTitle,
  faqIntro,
  questions,
  closeTitle,
  closeCopy,
  related,
  editorial = false,
  demoAfter = false,
  lead,
  children,
}) {
  const { pathname } = useLocation();
  const [camera, setCamera] = useState(true);
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    const hash = window.location.hash.slice(1);
    if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' });
    return () => {
      document.title = previous;
    };
  }, [title]);
  const [mic, setMic] = useState(true);
  const root = useRef(null);
  const editor = useRef(null);
  const cancel = useRef(null);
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
  const demo = (
    <>
      {!demoAfter && <Setup {...{ camera, setCamera, mic, setMic, start }} />}
      {!demoAfter && <small data-reveal="">Demo only · Your camera and microphone stay off</small>}
    </>
  );
  const editorBlock = (
    <section className="st-edit" data-reveal="">
      <div className="st-wrap">
        <div className="st-intro" data-reveal="">
          <h2>
            Every click
            <br />
            has a close-up.
          </h2>
          <p>
            On supported pages, clicks become zooms you can edit. Play the sample, adjust the zoom and give the
            frame your own look.
          </p>
        </div>
        <div data-reveal="">
          <Editor ref={editor} {...{ camera, setCamera, mic }} />
        </div>
        <a href="#demo" onClick={back} data-reveal="">
          Back to recording setup <ArrowDown size={16} />
        </a>
      </div>
    </section>
  );
  return (
    <div
      ref={root}
      className={`studio st-internal st-loom st-seo${editorial ? ' st-seo-editorial' : ''}`}
      data-studio-title={title}
    >
      <Header />
      <main>
        <div className="st-loom-hero">
          <div className="st-wrap">
            {lead}
            {kicker && (
              <p className="st-loom-kicker" data-reveal="">
                {kicker}
              </p>
            )}
            <h1 data-reveal="">{heading}</h1>
            {intro && <p data-reveal="">{intro}</p>}
            <div className="st-loom-cta" data-reveal="">
              <Install />
              {secondaryHref && (
                <a className="st-loom-ghost" href={secondaryHref}>
                  {secondaryLabel} <ArrowDown size={16} />
                </a>
              )}
            </div>
            {meta && (
              <ul className="st-seo-meta" data-reveal="">
                {meta.map((item) => (
                  <li key={item}>
                    <Mark value={item} />
                  </li>
                ))}
              </ul>
            )}
            {demo}
          </div>
        </div>

        {!demoAfter && editorBlock}

        {children}

        {demoAfter && (
          <div className="st-loom-hero st-seo-demo">
            <div className="st-wrap">
              <Setup {...{ camera, setCamera, mic, setMic, start }} />
              <small data-reveal="">Demo only · Your camera and microphone stay off</small>
            </div>
          </div>
        )}
        {demoAfter && editorBlock}

        {questions && (
          <section className="st-wrap st-loom-block st-loom-faq" id="faq">
            <div data-reveal="">
              <p className="st-loom-kicker">FAQ</p>
              <h2>{faqTitle}</h2>
              {faqIntro && <p className="st-seo-faq-intro">{faqIntro}</p>}
            </div>
            <div data-reveal="">
              {questions.map(([q, a], i) => (
                <details
                  key={q}
                  ref={(node) => {
                    if (node && i === 0) node.open = true;
                  }}
                >
                  <summary>
                    {q}
                    <Plus size={19} />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {closeTitle && (
          <section className="st-end">
            <EndMark />
            <h2 data-reveal="">{closeTitle}</h2>
            <div className="st-seo-close" data-reveal="">
              <Install />
              <a className="st-loom-ghost" href={siteHref(pathname, '/')}>
                Learn More
              </a>
            </div>
            {closeCopy && <p data-reveal="">{closeCopy}</p>}
          </section>
        )}

        {related && (
          <nav className="st-wrap st-seo-related" aria-label="Related pages" data-reveal="">
            {related.map(([href, label]) => (
              <a key={href} href={siteHref(pathname, href)}>
                {label}
              </a>
            ))}
          </nav>
        )}
      </main>
      <Footer />
    </div>
  );
}
