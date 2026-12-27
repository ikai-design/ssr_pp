import { Children, useEffect, useRef, useState } from 'react';
import { useCanonicalLink } from '../../hooks/useCanonicalLink';
import { Header, Footer } from './Shared';
import './studio.css';
import './internal.css';

export default function LegalDocumentLayout({ title, meta, canonicalHref, children }) {
  useCanonicalLink(canonicalHref || undefined);
  useEffect(() => {
    const previous = document.title;
    document.title = `${title} | Simple Screen Recorder`;
    const hash = window.location.hash.slice(1);
    if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo(0, 0);
    return () => {
      document.title = previous;
    };
  }, [title]);
  const article = useRef(null);
  const list = useRef(null);
  const sections = Children.toArray(children).map((section) => {
    const heading = Children.toArray(section.props.children)[0];
    return { id: heading.props.id, label: heading.props.children };
  });
  const [active, setActive] = useState(0);
  useEffect(() => {
    const headings = Array.from(article.current.querySelectorAll('h2'));
    function update() {
      const last = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(
        last
          ? headings.length - 1
          : Math.max(
              0,
              headings.findLastIndex((h) => h.getBoundingClientRect().top <= 125),
            ),
      );
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  useEffect(() => {
    const nav = list.current;
    const item = nav.children[active];
    if (
      item.offsetTop < nav.scrollTop ||
      item.offsetTop + item.offsetHeight > nav.scrollTop + nav.clientHeight
    )
      nav.scrollTop = item.offsetTop - nav.clientHeight / 2;
  }, [active]);
  return (
    <div className="studio st-internal">
      <Header />
      <main className="st-wrap st-document">
        <h1>{title}</h1>
        <p>
          {meta.split(' · ').map((part) => (
            <span key={part}>{part}</span>
          ))}
        </p>
        <div className="st-reading">
          <aside>
            <strong>On this page</strong>
            <nav aria-label="On this page" ref={list}>
              {sections.map(({ id, label }, i) => (
                <a key={id} href={'#' + id} aria-current={active === i ? 'location' : undefined}>
                  {label}
                </a>
              ))}
            </nav>
            <select
              aria-label="Jump to section"
              value={sections[active].id}
              onChange={(e) => (window.location.hash = e.target.value)}
            >
              {sections.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </aside>
          <article ref={article}>{children}</article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
