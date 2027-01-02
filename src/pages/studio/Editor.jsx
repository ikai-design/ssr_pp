import { createElement, useEffect, useImperativeHandle, useRef, useState } from 'react';
import {
  Camera,
  Check,
  Focus,
  Mic,
  MicOff,
  MountainSnow,
  MousePointer2,
  MoveUpRight,
  Pause,
  Play,
  RotateCcw,
  Wallpaper,
} from 'lucide-react';
import Presenter from './Presenter';

const length = 12;
const backgrounds = ['Aurora', 'Sky', 'Mint', 'Graphite'];
const tabs = [
  ['Style', Wallpaper],
  ['Zoom', Focus],
  ['Camera', Camera],
];
const time = (value) => '00:' + String(Math.floor(value)).padStart(2, '0');
const clamp = (t) => Math.max(0, Math.min(1, t));

function Options({ items, value, change, labels }) {
  return (
    <div className="st-options">
      {items.map((label, i) => (
        <button key={label} aria-label={labels?.[i]} aria-pressed={i === value} onClick={() => change(i)}>
          {label}
        </button>
      ))}
    </div>
  );
}

function Slider({ name, value, change, min, max }) {
  return (
    <label className="st-slider">
      {name}
      <span>{value}%</span>
      <input type="range" min={min} max={max} value={value} onChange={(e) => change(+e.target.value)} />
    </label>
  );
}

export default function Editor({ ref, camera, setCamera, mic, previewOnHover = false }) {
  const [playing, play] = useState(false);
  const [t, seek] = useState(0);
  const [tab, select] = useState(0);
  const [bg, paint] = useState(0);
  const [padding, pad] = useState(10);
  const [depth, zoom] = useState(165);
  const [position, move] = useState(1);
  const [radius, round] = useState(2);
  const [shadow, shade] = useState(true);
  const [size, resize] = useState(18);
  const [shape, reshape] = useState(0);
  const [count, countdown] = useState(0);
  const remaining = useRef(1000);
  const hoverHold = useRef(false);
  useImperativeHandle(
    ref,
    () => ({
      prepare(source) {
        hoverHold.current = false;
        play(false);
        select(0);
        pad([10, 6, 0][source]);
        seek(0);
        countdown(0);
      },
      begin(delay) {
        hoverHold.current = false;
        remaining.current = 1000;
        countdown(delay);
        play(true);
      },
      pause() {
        play(false);
        countdown(0);
      },
    }),
    [],
  );
  function preview(restart = false) {
    if (!previewOnHover || hoverHold.current || count) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (playing && t < length) return;
    if (t >= length) {
      if (!restart) return;
      seek(0);
    }
    countdown(0);
    play(true);
  }
  function holdPreview() {
    hoverHold.current = true;
  }

  useEffect(() => {
    if (!playing) return;
    if (count) {
      const end = performance.now() + remaining.current;
      const id = setTimeout(() => countdown(count - 1), remaining.current);
      return () => {
        clearTimeout(id);
        const left = end - performance.now();
        remaining.current = left > 2 ? left : 1000;
      };
    }
    let id,
      last = performance.now();
    function tick(now) {
      const elapsed = (now - last) / 1000;
      seek((value) => Math.min(length, value + elapsed));
      last = now;
      id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing, count]);
  useEffect(() => {
    if (t === length) {
      const id = requestAnimationFrame(() => play(false));
      return () => cancelAnimationFrame(id);
    }
  }, [t]);
  useEffect(() => {
    const node = document.getElementById('editor');
    const studio = node?.closest('.studio');
    if (!node || !studio) return;
    if (!('IntersectionObserver' in window)) {
      studio.dataset.alpine = '';
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        studio.dataset.alpine = '';
        observer.disconnect();
      },
      { rootMargin: '280px 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  function scrub(value) {
    holdPreview();
    countdown(0);
    play(false);
    seek(value);
  }
  const first = t < 6;
  const amount = clamp(Math.min(t - (first ? 2 : 7), (first ? 5.8 : 11.5) - t) / 0.85);
  const scale = 1 + (depth / 100 - 1) * amount * amount * (3 - 2 * amount);
  const travel = clamp((t - 5.8) / 1.2);
  const cursor = travel * travel * (3 - 2 * travel);
  const point = {
    left: 14 + cursor * 75 + '%',
    top: 75 - cursor * 65 - Math.sin(cursor * Math.PI) * 9 + '%',
  };
  const run = playing && t < length;
  const recording = run && count === 0;
  return (
    <div
      id="editor"
      role="region"
      aria-label="Sample video editor"
      tabIndex="-1"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') preview(true);
      }}
      onPointerMove={(event) => {
        if (event.pointerType === 'mouse') preview();
      }}
      onPointerLeave={() => {
        hoverHold.current = false;
      }}
    >
      <div className="st-work">
        <div className="st-screen">
          {backgrounds.map((name, i) => (
            <div
              className="st-backdrop"
              key={name}
              data-bg={i}
              style={{ opacity: i === 0 || i === bg ? 1 : 0 }}
            />
          ))}
          <div
            className="st-film"
            style={{
              inset: padding + '%',
              borderRadius: radius + 'cqw',
              boxShadow: shadow ? undefined : 'none',
              transform: 'scale(' + scale + ')',
              transformOrigin: first ? '13% 78%' : '89% 10%',
            }}
          >
            <div className="st-site">
              <div className="st-row">
                <strong>
                  <MountainSnow />
                  Ridge
                </strong>
                <span>Journeys &emsp; Journal &emsp; About</span>
                <b>
                  Plan a trip <MoveUpRight />
                </b>
              </div>
              <div>01 / 03</div>
              <em>The Alps</em>
              <b>
                Explore route <MoveUpRight />
              </b>
            </div>
            <span
              className="st-ripple"
              style={{
                ...point,
                opacity: 1 - clamp((t - (first ? 2 : 7)) / 0.6),
                transform: 'scale(' + clamp((t - (first ? 2 : 7)) / 0.6) + ')',
              }}
            />
            <MousePointer2 className="st-pointer" style={point} />
          </div>
          <Presenter
            data-visible={camera}
            aria-hidden={!camera}
            className="st-bubble"
            alt="Sample presenter"
            active={camera && recording}
            style={{
              width: size + '%',
              borderRadius: ['50%', '22%', '3%'][shape],
              left: (position % 2 ? 97 - size : 3) + '%',
              top: position > 1 ? '5%' : 95 - (size * 16) / 9 + '%',
            }}
          />
          <div className="st-count" data-counting={count > 0} data-paused={!playing}>
            {count > 0 && (
              <span key={count}>
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <circle cx="50" cy="50" r="47" pathLength="1" />
                </svg>
                {count}
              </span>
            )}
          </div>
        </div>
        <div className="st-transport">
          <button
            aria-label={run ? 'Pause preview' : t === length ? 'Replay preview' : 'Play preview'}
            onClick={() => {
              if (t === length) seek(0);
              if (run) holdPreview();
              else hoverHold.current = false;
              play(!run);
            }}
          >
            {run ? <Pause /> : t === length ? <RotateCcw /> : <Play />}
          </button>
          {time(t)} <span>/ 00:12</span>
          {mic ? <Mic aria-label="Microphone enabled" /> : <MicOff aria-label="Microphone disabled" />}
          <span>Sample preview</span>
        </div>
        <div className="st-track">
          <i />
          <i />
          {[2, 7].map((s, i) => (
            <button
              key={s}
              data-active={amount > 0 && first === (i === 0)}
              aria-label={`Edit zoom at ${s} seconds`}
              style={{ left: (s / length) * 100 + '%', width: ((i ? 4.5 : 3.8) / length) * 100 + '%' }}
              onClick={() => {
                select(1);
                scrub(s + 1);
              }}
            >
              <Focus size={13} />
              Zoom
            </button>
          ))}
          <span style={{ left: (t / length) * 100 + '%' }} />
          <input
            aria-label="Preview timeline"
            type="range"
            min="0"
            max={length}
            step=".01"
            value={t}
            onChange={(e) => scrub(+e.target.value)}
          />
        </div>
      </div>
      <div className="st-inspector">
        <div className="st-tabs" style={{ '--selected': tab }}>
          {tabs.map(([name, Icon], i) => (
            <button
              key={name}
              aria-pressed={tab === i}
              onClick={() => {
                select(i);
                if (i === 1) scrub(first ? 3 : 8);
              }}
            >
              {createElement(Icon, { size: 15 })}
              {name}
            </button>
          ))}
        </div>
        <div className="st-tools" key={tab}>
          {tab === 0 ? (
            <>
              <h4>Background</h4>
              <div className="st-colors">
                {backgrounds.map((name, i) => (
                  <button
                    key={name}
                    data-bg={i}
                    aria-label={name}
                    aria-pressed={bg === i}
                    onClick={() => paint(i)}
                  >
                    {bg === i && <Check size={17} />}
                  </button>
                ))}
              </div>
              <Slider name="Padding" min={0} max={20} value={padding} change={pad} />
              <Slider name="Corner radius" min={0} max={8} value={radius} change={round} />
              <button role="switch" aria-checked={shadow} onClick={() => shade(!shadow)}>
                Shadow
                <span />
              </button>
            </>
          ) : tab === 1 ? (
            <>
              <h4>Zoom on click</h4>
              <Options
                items={['First click', 'Second click']}
                value={first ? 0 : 1}
                change={(i) => scrub(i ? 8 : 3)}
              />
              <Slider
                name="Zoom strength"
                min={100}
                max={220}
                value={depth}
                change={(value) => {
                  scrub(first ? 3 : 8);
                  zoom(value);
                }}
              />
            </>
          ) : (
            <>
              <button role="switch" aria-checked={camera} onClick={() => setCamera(!camera)}>
                Show camera
                <span />
              </button>
              {camera && (
                <>
                  <h4>Position</h4>
                  <Options
                    items={['↙', '↘', '↖', '↗']}
                    labels={['Bottom left', 'Bottom right', 'Top left', 'Top right']}
                    value={position}
                    change={move}
                  />
                  <Slider name="Size" min={12} max={34} value={size} change={resize} />
                  <h4>Shape</h4>
                  <Options items={['Circle', 'Rounded', 'Square']} value={shape} change={reshape} />
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
