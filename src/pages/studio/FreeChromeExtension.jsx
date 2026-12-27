import SeoPage, { CompareTable, PointGrid, SectionIntro } from './SeoPage';
import SeoAltPage, { AltIntro, SpecList } from './SeoAltPage';

const related = [
  ['/blog', 'Blog'],
  ['/', 'Main Home'],
  ['/loom-alternative/', 'Loom Alternative'],
  ['/screen-studio-alternative/', 'Screen Studio Alternative'],
  ['/cap-alternative/', 'Cap Alternative'],
];

const headers = ['Feature List', 'Simple Screen Recorder', 'Basic Competitor Ext'];

const rows = [
  ['Monthly Cost', <strong>Free</strong>, 'Free (Basic) / Paid Upgrades'],
  ['Auto-zoom click spotlight', '✓ Yes', '✗ No'],
  ['No Account Sign-up', '✓ Yes', '✗ No'],
  ['Video Length ceilings', <strong>No plan cap</strong>, 'Often capped on free plans'],
  ['Browser frames & stage gradients', '✓ Yes', '✗ No'],
];

const specs = [
  [
    'WebCodecs Pipeline',
    'MP4 up to 4K',
    'Hardware-accelerated encoding on your computer, from 720p up to 4K, with crop and aspect-ratio presets for any platform.',
  ],
  [
    'Local Sandbox',
    'Private by design',
    'Recording, editing and export happen in your browser. Nothing is uploaded and no account is needed.',
  ],
  [
    'Minimalist Aesthetic',
    'Webcam and recordings library',
    'Your camera records as a separate track you can adjust later, and every recording is saved on your device to reopen and re-edit.',
  ],
];

const features = [
  [
    '',
    'Auto zoom on clicks',
    'Each click becomes a zoom block on the timeline that you can move, resize, delete or add.',
  ],
  [
    '',
    'Designer Layouts',
    'Wrap recordings in standard browser bars with soft shadow margins and colorful canvas borders. Polish up standard interface elements in seconds.',
  ],
  [
    '',
    'On-device processing',
    'No video data ever reaches external cloud systems. All video rendering is processed on-device. Ideal for secure corporate codebases.',
  ],
];

const questions = [
  [
    'How secure is the extension?',
    'Recording, editing and export run in your browser. Nothing is uploaded and the extension does not collect data. Chrome asks for permission before each capture.',
  ],
  ['Are there watermarks on my videos?', 'No. Exported MP4s have no watermark or logo.'],
];

const altHeaders = ['Feature', 'Simple Screen Recorder', 'Typical free recorder'];

export default function FreeChromeExtension({ alt = false } = {}) {
  if (alt) {
    return (
      <SeoAltPage
        title="Free Screen Recorder Chrome Extension with Auto Zoom (No Account) | Simple Screen Recorder"
        kicker="Chrome"
        heading="Free screen recorder Chrome extension with automatic zoom."
        intro="Record a tab, window or your screen. Every click becomes a smooth zoom, your webcam stays editable, and you export an MP4 on your computer. No account, no watermark, nothing uploaded."
        secondaryHref="#extension-specs"
        secondaryLabel="What you get"
        faqTitle="Questions"
        faqIntro="Short answers about the free Chrome extension."
        questions={questions}
        closeTitle="Install the free screen recorder for Chrome"
        closeCopy="Install the Chrome extension, record a browser flow and export an MP4. Free, no account, nothing uploaded."
        currentHref="/studio/free-chrome-extension"
        related={related}
      >
        <section className="st-wrap st-loom-block" id="extension-specs">
          <AltIntro kicker="Included" title="What you get for free" copy="Every feature is included. There is no paid plan." />
          <SpecList
            items={[
              [
                'Export',
                'MP4 up to 4K',
                'Hardware-accelerated encoding on your computer, from 720p up to 4K, with crop and aspect-ratio presets for any platform.',
              ],
              [
                'Privacy',
                'Private by design',
                'Recording, editing and export happen in your browser. Nothing is uploaded and no account is needed.',
              ],
              [
                'Library',
                'Webcam and recordings',
                'Your camera records as a separate track you can adjust later, and every recording is saved on your device to reopen and re-edit.',
              ],
            ]}
          />
        </section>

        <section className="st-wrap st-loom-block" id="compare-table">
          <AltIntro
            kicker="A general comparison"
            title="How it compares with typical free recorders"
            copy="Individual tools differ, so check the one you are considering."
          />
          <CompareTable
            headers={altHeaders}
            rows={rows}
            ariaLabel="How it compares with typical free recorders"
            swipe="Each row lists Simple Screen Recorder and a typical free recorder."
          />
        </section>

        <section className="st-wrap st-loom-block" id="features">
          <AltIntro kicker="The recording" title="A short path from capture to a clean frame" />
          <SpecList
            items={[
              [
                'Zoom',
                'Auto zoom on clicks',
                'Each click becomes a zoom block on the timeline that you can move, resize, delete or add.',
              ],
              [
                'Frame',
                'Browser frames and backgrounds',
                'Wrap recordings in standard browser bars with soft shadow margins and colorful canvas borders.',
              ],
              [
                'Device',
                'Processed on your computer',
                'Recording, editing and export stay in the browser. Nothing is uploaded.',
              ],
            ]}
          />
        </section>
      </SeoAltPage>
    );
  }
  return (
    <SeoPage
      title="Free Screen Recorder Chrome Extension with Auto Zoom (No Account) | Simple Screen Recorder"
      kicker="Chrome extension · Free, no account"
      heading="Free screen recorder Chrome extension with automatic zoom."
      intro="Record a tab, window or your screen. Every click becomes a smooth zoom, your webcam stays editable, and you export an MP4 on your computer. No account, no watermark, nothing uploaded."
      secondaryHref="#extension-specs"
      secondaryLabel="Explore Tech Specs"
      meta={['✓ Private MP4 Exports', '✓ Webcam overlay', '✓ No watermark']}
      faqTitle="Questions"
      faqIntro="Short answers about the free Chrome extension."
      questions={questions}
      closeTitle="Install the free screen recorder for Chrome"
      closeCopy="Install the Chrome extension, record a browser flow and export an MP4. Free, no account, nothing uploaded."
      related={related}
    >
      <section className="st-wrap st-loom-block" id="extension-specs">
        <SectionIntro kicker="Technical Specs" title="What you get for free" copy="Every feature is included. There is no paid plan." />
        <PointGrid items={specs} />
      </section>

      <section className="st-wrap st-loom-block" id="compare-table">
        <SectionIntro
          kicker="Comparison Specs"
          title="How it compares with typical free recorders"
          copy="A general comparison with common free plans. Individual tools differ, so check the one you are considering."
        />
        <CompareTable
          headers={headers}
          rows={rows}
          ariaLabel="How it compares with typical free recorders"
          swipe="Each row lists Simple Screen Recorder and Basic Competitor Ext."
        />
      </section>

      <section className="st-wrap st-loom-block" id="features">
        <SectionIntro
          kicker="Core Features"
          title="Simple, clean browser recordings"
          copy="A minimalist workflow offering professional zoom results."
        />
        <PointGrid items={features} />
      </section>
    </SeoPage>
  );
}
