import { useEffect, useRef, useState } from 'react';
import { Film, FolderClosed, MousePointer2, X } from 'lucide-react';
import { V2_ASSETS } from '../v2Assets';
import { ExportAnimation } from '../animations';
import { LazyVideo } from './LazyVideo';

// SPEC §5.5. Copy is NEEDS APPROVAL (PRD §6.2); numbers must match PRD §6.4.
const TABS = [
  { id: 'record', n: '01', label: 'Record', caption: 'Record a tab, window or screen', frame: 'recording · tab', media: V2_ASSETS.home.tabs.record, desc: 'A Chrome tab being recorded.' },
  { id: 'zoom', n: '02', label: 'Auto-zoom', caption: 'Every click becomes a zoom', frame: 'auto-zoom · on every click', media: V2_ASSETS.home.tabs.zoom, desc: 'The recording zooms in on each click and back out.' },
  { id: 'edit', n: '03', label: 'Edit', caption: 'Background, frame, camera, zoom blocks', frame: 'editor · style, zoom, camera', media: V2_ASSETS.home.tabs.edit, desc: 'The editor: a background, a window frame, the camera bubble and a selected zoom block on the timeline.' },
  { id: 'export', n: '04', label: 'Export', caption: 'MP4 up to 4K, saved on your device', frame: 'export · on your device', media: V2_ASSETS.home.tabs.export /* null → <ExportAnimation/> */, desc: 'Export settings: Standard, High or Max quality, up to 4K, saved as an MP4 on the computer.' },
];
const ADVANCE_MS = 7000;

const STICKERS = [
  { n: 1, icon: <MousePointer2 />, title: 'Click', small: '→ zoom 1.5×' },
  { n: 2, icon: <Film />, title: 'MP4', small: 'up to 4K' },
  { n: 3, icon: <X />, title: 'No watermark', small: 'ever' },
  { n: 4, icon: <FolderClosed />, title: 'Stays on your device', small: null },
];

function PanelMedia({ tab, active, first }) {
  const { media } = tab;
  if (!media) return <ExportAnimation />;
  if (media.img) {
    return (
      <img
        className="h-shot"
        src={media.img}
        srcSet={media.srcSet}
        sizes="(max-width: 1100px) 100vw, 1060px"
        width={media.width}
        height={media.height}
        alt={tab.desc}
        loading={first ? 'eager' : 'lazy'}
        decoding="async"
      />
    );
  }
  return <LazyVideo src={media.src} poster={media.poster} label={tab.desc} active={active} aspectRatio="16 / 9" />;
}

/** Four-tab product demo under the hero (WAI-ARIA tabs, automatic activation). */
export function HeroDemoTabs() {
  const [active, setActive] = useState(0);
  const [userTookOver, setUserTookOver] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [stageVisible, setStageVisible] = useState(false);
  const [docVisible, setDocVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const stageRef = useRef(null);
  const tabRefs = useRef([]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const update = () => setDocVisible(document.visibilityState === 'visible');
    update();
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(([e]) => setStageVisible(e.intersectionRatio >= 0.25), { threshold: [0, 0.25, 0.5] });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const autoAdvance = !reduced && !userTookOver;
  const running = autoAdvance && !hovered && !focusWithin && stageVisible && docVisible;

  useEffect(() => {
    if (!running) return undefined;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % TABS.length), ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [running, active]);

  const select = (index, { focus = false } = {}) => {
    setUserTookOver(true);
    setActive(index);
    const btn = tabRefs.current[index];
    if (btn) {
      if (focus) btn.focus();
      if (window.matchMedia('(max-width: 760px)').matches) {
        btn.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduced ? 'auto' : 'smooth' });
      }
    }
  };

  const onKeyDown = (e) => {
    const last = TABS.length - 1;
    let next = null;
    if (e.key === 'ArrowRight') next = active === last ? 0 : active + 1;
    else if (e.key === 'ArrowLeft') next = active === 0 ? last : active - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    if (next === null) return;
    e.preventDefault();
    select(next, { focus: true });
  };

  return (
    <div
      ref={stageRef}
      className={`h-stage${running ? ' is-running' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocusWithin(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocusWithin(false);
      }}
    >
      <div className="h-tabs" role="tablist" aria-label="Product demo" onKeyDown={onKeyDown}>
        {TABS.map((tab, i) => {
          const selected = i === active;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-controls={`panel-${tab.id}`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              className="h-tab"
              onClick={() => select(i)}
            >
              <span className="h-tab__n">{tab.n}</span>
              {tab.label}
              {/* Shown only while the timer runs; it restarts with the timer, so bar and timer stay in sync. */}
              {selected && running ? <span key={active} className="h-tab__progress" aria-hidden="true" /> : null}
            </button>
          );
        })}
      </div>

      <div className="h-frame">
        <div className="h-frame__bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>{TABS[active].frame}</span>
        </div>
        {TABS.map((tab, i) => (
          <div
            key={tab.id}
            role="tabpanel"
            id={`panel-${tab.id}`}
            aria-labelledby={`tab-${tab.id}`}
            hidden={i !== active}
            className="h-panel"
          >
            {tab.media?.img ? null : <p className="visually-hidden">{tab.desc}</p>}
            <PanelMedia tab={tab} active={i === active} first={i === 0} />
            <span className="h-panel__caption">{tab.caption}</span>
          </div>
        ))}
      </div>

      {STICKERS.map(({ n, icon, title, small }) => (
        <div key={n} className={`h-sticker h-sticker--${n}`} aria-hidden="true">
          {icon}
          <span>
            {title}
            {small ? <small>{small}</small> : null}
          </span>
        </div>
      ))}
    </div>
  );
}
