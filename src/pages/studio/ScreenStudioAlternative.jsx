import SeoPage, { CompareTable, PointGrid, SectionIntro } from './SeoPage';
import SeoAltPage, { AltIntro, SpecList } from './SeoAltPage';

const related = [
  ['/blog', 'Blog'],
  ['/', 'Main Home'],
  ['/loom-alternative/', 'Loom Alternative'],
  ['/cap-alternative/', 'Cap Alternative'],
  ['/free-chrome-extension/', 'Free Chrome Recorder'],
];

const headers = ['Operating System', 'Simple Screen Recorder', 'Screen Studio'];

const rows = [
  ['Windows 10 / 11', '✓ Supported (Via Chrome)', '✗ Not available'],
  ['Linux (Ubuntu, Arch, Fedora)', '✓ Supported (Via Chrome)', '✗ Not available'],
  ['macOS (Intel & Apple Silicon)', '✓ Supported (Via Chrome)', '✓ Supported (Native)'],
  ['ChromeOS (Chromebooks)', '✓ Supported (Via Chrome)', '✗ Not available'],
  ['Price Model', <strong>Free</strong>, 'Paid subscription'],
];

const points = [
  [
    'Zoom',
    'Editable click zooms',
    'The extension records where you click in the tab. Each click becomes a zoom block on the timeline that you can move, resize, delete or add.',
  ],
  [
    'Export',
    'Local MP4 up to 4K',
    'Hardware-accelerated encoding runs on your computer. Nothing is uploaded, and there is no watermark.',
  ],
  [
    'Honest take',
    'When Screen Studio is better',
    'If you are on a Mac and record native apps, not only the browser, Screen Studio is the more complete tool: a mature editor, cursor effects and polished presets. It is a paid subscription.',
  ],
];

const questions = [
  [
    'Why is Screen Studio macOS only?',
    'Screen Studio is a native Mac app built on Apple-specific APIs. Simple Screen Recorder is a Chrome extension built on standard web APIs, so it runs on every desktop system where Chrome runs.',
  ],
  [
    'Do I need to install heavy desktop libraries?',
    'No. Simple Screen Recorder installs from the Chrome Web Store like any other extension. There is no desktop app to download.',
  ],
  [
    'Can I record desktop apps outside Chrome?',
    'Simple Screen Recorder is optimized for Chrome tab recordings to ensure accurate click coordinate spotlight tracking. While it can capture other desktop windows using standard Chrome share pipelines, click auto-zoom spotlighting works exclusively on tab recordings.',
  ],
];

export default function ScreenStudioAlternative({ alt = false } = {}) {
  if (alt) {
    return (
      <SeoAltPage
        title="Screen Studio Alternative for Windows & Linux — Free Chrome Extension | Simple Screen Recorder"
        kicker="Screen Studio"
        heading="Click-zoom screen recordings on Windows & Linux."
        intro="Screen Studio is macOS only. Simple Screen Recorder brings the same idea to any computer that runs Chrome: every click becomes a smooth zoom, with a webcam overlay, backgrounds and a local MP4 export. Free, no account."
        secondaryHref="#os-comparison"
        secondaryLabel="Check compatibility"
        faqTitle="Windows and Linux"
        faqIntro="Short answers if you are looking past a Mac-only recorder."
        questions={questions}
        closeTitle="Record click-zoom demos on any computer"
        closeCopy="Install the Chrome extension, record a browser flow and export an MP4. Free, no account, nothing uploaded."
        currentHref="/studio/screen-studio-alternative"
        related={related}
      >
        <section className="st-wrap st-loom-block" id="os-comparison">
          <AltIntro
            kicker="Platforms"
            title="Where each tool runs"
            copy="Based on public information checked in October 2026."
          />
          <CompareTable
            headers={headers}
            rows={rows}
            ariaLabel="Where each tool runs"
            swipe="Each row lists Simple Screen Recorder and Screen Studio."
          />
        </section>

        <section className="st-wrap st-loom-block" id="why-switch">
          <AltIntro
            kicker="The honest split"
            title="Browser demos here. Native Mac apps there."
            copy="Simple Screen Recorder is built for browser walkthroughs. Screen Studio is a full desktop recorder for Mac."
          />
          <SpecList
            items={[
              [
                'Zoom',
                'Editable click zooms',
                'The extension records where you click in the tab. Each click becomes a zoom block on the timeline that you can move, resize, delete or add.',
              ],
              [
                'Export',
                'Local MP4 up to 4K',
                'Hardware-accelerated encoding runs on your computer. Nothing is uploaded, and there is no watermark.',
              ],
              [
                'Mac',
                'When Screen Studio is better',
                'If you are on a Mac and record native apps, not only the browser, Screen Studio is the more complete tool: a mature editor, cursor effects and polished presets. It is a paid subscription.',
              ],
            ]}
          />
        </section>
      </SeoAltPage>
    );
  }
  return (
    <SeoPage
      title="Screen Studio Alternative for Windows & Linux — Free Chrome Extension | Simple Screen Recorder"
      kicker="Comparison · Windows & Linux Compatible"
      heading="Click-zoom screen recordings on Windows & Linux."
      intro="Screen Studio is macOS only. Simple Screen Recorder brings the same idea to any computer that runs Chrome: every click becomes a smooth zoom, with a webcam overlay, backgrounds and a local MP4 export. Free, no account."
      secondaryHref="#os-comparison"
      secondaryLabel="Check OS Compatibility"
      meta={['✓ Works on Windows 10/11', '✓ Works on Linux (Ubuntu, Fedora, etc.)', '✓ Free Chrome Extension']}
      faqTitle="Questions about Windows and Linux"
      faqIntro="Short answers for people looking for a Screen Studio alternative."
      questions={questions}
      closeTitle="Record click-zoom demos on any computer"
      closeCopy="Install the Chrome extension, record a browser flow and export an MP4. Free, no account, nothing uploaded."
      related={related}
    >
      <section className="st-wrap st-loom-block" id="os-comparison">
        <SectionIntro
          kicker="Platforms"
          title="Where each tool runs"
          copy="Based on public information checked in October 2026."
        />
        <CompareTable
          headers={headers}
          rows={rows}
          ariaLabel="Where each tool runs"
          swipe="Each row lists Simple Screen Recorder and Screen Studio."
        />
      </section>

      <section className="st-wrap st-loom-block" id="why-switch">
        <SectionIntro
          kicker="Differences"
          title="What to expect, and when to choose Screen Studio"
          copy="Simple Screen Recorder is built for browser walkthroughs. Screen Studio is a full desktop recorder for Mac."
        />
        <PointGrid items={points} />
      </section>
    </SeoPage>
  );
}
