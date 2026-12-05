import { Film, FolderClosed, Image, Mic, Pause } from 'lucide-react';
import { ScrollReveal } from '../../../components/ScrollReveal';
import { V2_ASSETS } from '../v2Assets';
import { FEATURES } from './features';
import { LazyVideo } from './LazyVideo';

const byTitle = Object.fromEntries(FEATURES.map((f) => [f.title, f]));
const BIG = byTitle['Auto zoom on clicks'];
const MID = [
  { ...byTitle['Webcam overlay'], viz: 'webcam' },
  { ...byTitle['Crop and aspect ratios'], viz: 'ratios' },
];
const SMALL = [
  { ...byTitle['Pause and resume'], icon: <Pause /> },
  { ...byTitle['Backgrounds and browser frames'], icon: <Image /> },
  { ...byTitle['MP4 up to 4K'], icon: <Film /> },
  { ...byTitle['Recordings library'], icon: <FolderClosed /> },
  { ...byTitle['Microphone and system audio'], icon: <Mic /> },
];

function WebcamViz() {
  return (
    <div className="h-viz h-viz--webcam" aria-hidden="true">
      <i />
      <i />
      <span className="h-viz__cam" />
    </div>
  );
}

function RatiosViz() {
  const shot = V2_ASSETS.home.featRatiosShot;
  if (shot) return <img className="h-viz h-viz--shot" src={shot.img} alt="" loading="lazy" decoding="async" />;
  return (
    <div className="h-viz h-viz--ratios" aria-hidden="true">
      {['16:9', '9:16', '1:1', '4:3'].map((r) => (
        <span key={r} className={`h-ratio h-ratio--${r.replace(':', 'x')}`}>
          {r}
        </span>
      ))}
    </div>
  );
}

/** Feature bento (SPEC §5.6). Copy is unchanged from the old feature grid. */
export function FeatureBento() {
  const zoom = V2_ASSETS.home.tabs.zoom;
  return (
    <section id="features" className="h-section h-features" aria-labelledby="features-title">
      <div className="h-container">
        <ScrollReveal>
          <p className="h-label">[03] Features</p>
          <h2 id="features-title" className="h-h2">
            Everything you need for a <mark>clean</mark> demo video.
          </h2>
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <div className="h-bento">
            <article className="h-card h-bento__big">
              <p className="h-label">The main trick</p>
              <h3>{BIG.title}</h3>
              <p>{BIG.body}</p>
              <div className="h-bento__media">
                <LazyVideo src={zoom.src} poster={zoom.poster} label="Auto zoom example" aspectRatio="16 / 9" />
              </div>
            </article>
            {MID.map(({ title, body, viz }) => (
              <article key={title} className="h-card h-bento__mid">
                {viz === 'webcam' ? <WebcamViz /> : <RatiosViz />}
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>

          <div className="h-bento__small">
            {SMALL.map(({ title, body, icon }) => (
              <article key={title} className="h-card h-bento__sm">
                <span className="h-bento__icon" aria-hidden="true">
                  {icon}
                </span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
