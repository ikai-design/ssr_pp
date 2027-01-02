import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { CHROME_WEB_STORE_URL, TALLY_FEEDBACK_URL, SUPPORT_MAILTO } from '../../config';
import { ChromeIcon } from '../v2/home/ChromeIcon';
import { homeHref, siteHref } from './studioLinks';
import './aurora.js';

function Brand() {
  const { pathname } = useLocation();
  return (
    <a className="st-brand" href={homeHref(pathname, 'top')}>
      <img src="/logo-video.svg" width="27" height="27" alt="" />
      Simple Screen Recorder
    </a>
  );
}

export function EndMark() {
  return (
    <svg
      className="st-end-mark"
      viewBox="87 75 473 499"
      width="56"
      height="56"
      aria-hidden="true"
      data-reveal=""
    >
      <path
        d="M297.149 75C435.041 75 560 186.705 560 324.5C560 462.295 435.041 574 297.149 574C159.257 574 87 462.295 87 324.5C87 186.705 159.257 75 297.149 75Z"
        fill="currentColor"
      />
      <rect className="st-end-bar" x="235" y="249" width="56" height="151" rx="28" fill="white" />
      <rect className="st-end-bar" x="355" y="249" width="56" height="151" rx="28" fill="white" />
    </svg>
  );
}

export function Install() {
  return (
    <a className="st-install" href={CHROME_WEB_STORE_URL} target="_blank" rel="noreferrer">
      <ChromeIcon size={20} />
      Add to Chrome · Free
    </a>
  );
}

export function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const y = window.scrollY;
    const { overflow, position, top, width } = document.body.style;
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${y}px`;
    document.body.style.width = '100%';
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.position = position;
      document.body.style.top = top;
      document.body.style.width = width;
      window.scrollTo(0, y);
    };
  }, [open]);
  useEffect(() => {
    const media = window.matchMedia('(min-width: 901px)');
    const close = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener('change', close);
    return () => media.removeEventListener('change', close);
  }, []);
  return (
    <header
      className="st-row"
      data-nav={open ? 'open' : undefined}
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') {
          setOpen(false);
          e.currentTarget.querySelector('button').focus();
        }
      }}
    >
      <Brand />
      <button
        aria-controls="st-nav"
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav id="st-nav" aria-label="Site" data-open={open} onClick={() => setOpen(false)}>
        <a href={homeHref(pathname, 'editor')}>Editor</a>
        <a href={homeHref(pathname, 'privacy')}>Privacy</a>
        <a href={homeHref(pathname, 'faq')}>FAQ</a>
        <a href={TALLY_FEEDBACK_URL} target="_blank" rel="noreferrer">
          Feedback <ArrowUpRight size={14} />
        </a>
        <Install />
      </nav>
      <a className="st-small" href={CHROME_WEB_STORE_URL} target="_blank" rel="noreferrer">
        Add to Chrome
      </a>
    </header>
  );
}

export function Footer() {
  const { pathname } = useLocation();
  return (
    <footer className="st-wrap st-row">
      <Brand />
      <nav>
        <a href={siteHref(pathname, '/privacy')}>Privacy</a>
        <a href={siteHref(pathname, '/terms')}>Terms</a>
        <a href={SUPPORT_MAILTO}>Support</a>
      </nav>
    </footer>
  );
}
