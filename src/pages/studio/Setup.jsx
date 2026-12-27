import { createElement, useState } from 'react';
import {
  AppWindow,
  Camera,
  CameraOff,
  Check,
  ChevronDown,
  Mic,
  MicOff,
  Monitor,
  PanelsTopLeft,
  Timer,
} from 'lucide-react';
import Presenter from './Presenter';

const sources = [
  ['Browser tab', PanelsTopLeft],
  ['Window', AppWindow],
  ['Full screen', Monitor],
];

export default function Setup({ camera, setCamera, mic, setMic, start }) {
  const [source, setSource] = useState(0);
  const [delay, setDelay] = useState(3);
  return (
    <div className="st-stage" id="demo">
      <div className="st-face" data-on={camera}>
        <Presenter alt="Sample webcam preview" active={camera} />
        <span>
          {mic ? (
            <i>
              <b />
              <b />
              <b />
              <b />
              <b />
            </i>
          ) : (
            <MicOff size={20} />
          )}
        </span>
      </div>
      <div className="st-panel">
        <div className="st-row">
          <span className="st-brand">
            <img src="/logo-video.svg" alt="" />
            Simple Screen Recorder
          </span>
          <label>
            <Timer size={15} />
            {delay ? delay + 's' : 'Off'}
            <ChevronDown size={12} />
            <select aria-label="Demo countdown" value={delay} onChange={(e) => setDelay(+e.target.value)}>
              {[0, 3, 5].map((d) => (
                <option key={d} value={d}>
                  {d ? d + 's' : 'Off'}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="st-sources" style={{ '--selected': source }}>
          {sources.map(([name, Icon], i) => (
            <button key={name} aria-pressed={i === source} onClick={() => setSource(i)}>
              {createElement(Icon, { size: 23 })}
              {name}
              {source === i && <Check size={14} />}
            </button>
          ))}
        </div>
        {[
          [mic, setMic, 'Microphone', mic ? Mic : MicOff],
          [camera, setCamera, 'Webcam', camera ? Camera : CameraOff],
        ].map(([on, toggle, name, Icon]) => (
          <button key={name} role="switch" aria-checked={on} onClick={() => toggle(!on)}>
            {createElement(Icon, { size: 18 })}
            {name}
            <span />
          </button>
        ))}
        <button className="st-start" onClick={() => start(source, delay)}>
          Start demo
        </button>
      </div>
      <div className="st-hint">
        Try the recorder
        <svg viewBox="0 0 110 64" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
          <path d="M105 3Q100 56 6 50m12-12L4 50l17 11" />
        </svg>
      </div>
    </div>
  );
}
