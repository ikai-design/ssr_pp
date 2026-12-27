import SeoPage, { CompareTable, PointGrid, SectionIntro } from './SeoPage';
import SeoAltPage, { AltIntro, SpecList } from './SeoAltPage';

const related = [
  ['/blog', 'Blog'],
  ['/', 'Main Home'],
  ['/loom-alternative/', 'Loom Alternative'],
  ['/screen-studio-alternative/', 'Screen Studio Alternative'],
  ['/free-chrome-extension/', 'Free Chrome Recorder'],
];

const headers = ['Feature Specs', 'Simple Screen Recorder', 'Cap Free Tier', 'Cap Pro Tier'];

const rows = [
  ['Installation Type', 'Chrome extension', 'Desktop App', 'Desktop App'],
  ['Monthly Price', <strong>Free</strong>, 'Free', '$12 / month'],
  ['Free plan length limit', <strong>No plan cap</strong>, '5-minute share links', 'Longer'],
  ['Auto zoom on clicks', '✓ Yes', '✓ Yes', '✓ Yes'],
  ['Account needed', '✗ No', 'For cloud sharing', 'For cloud sharing'],
  ['Share by link', '✗ No, you share the MP4', '✓ Yes', '✓ Yes'],
  ['Open source', '✗ No', '✓ Yes', '✓ Yes'],
  [
    'Platforms',
    'Anywhere Chrome runs: Windows, macOS, Linux, ChromeOS',
    'macOS, Windows',
    'macOS, Windows',
  ],
];

const setup = [
  [
    'Immediate Access',
    'Small setup',
    'Cap is installed as a desktop app. Simple Screen Recorder installs from the Chrome Web Store like any other extension.',
  ],
  [
    'No Cloud Required',
    'No account',
    'There is nothing to sign up for. Recordings stay in an on-device library and exports are saved to your computer.',
  ],
  [
    'Speed & Security',
    'Chrome permissions',
    'The extension works inside Chrome and only captures what you choose to share when Chrome asks for permission.',
  ],
];

const features = [
  [
    '',
    'Editable click zooms',
    'Each click becomes a zoom block on the timeline that you can move, resize, delete or add, so viewers see where to look.',
  ],
  [
    '',
    'Frames, backgrounds and webcam',
    'Add a browser frame and a gradient, colour or image background, and keep the webcam bubble adjustable after recording.',
  ],
  [
    '',
    'When Cap is better',
    'Choose Cap if you record desktop apps outside the browser, want instant share links, or prefer open-source software you can self-host.',
  ],
];

const questions = [
  [
    'Why choose an extension over a desktop app?',
    'If your demos happen in the browser, an extension is quicker to set up and stays out of the way. If you need to record native desktop apps, a desktop recorder is the better fit.',
  ],
  ['Is there a paid plan?', 'No. Simple Screen Recorder is free, with no watermark and no plan-based caps.'],
];

export default function CapAlternative({ alt = false } = {}) {
  if (alt) {
    return (
      <SeoAltPage
        title="Cap Alternative: Free Chrome Screen Recorder, No Download | Simple Screen Recorder"
        kicker="Cap"
        heading="A Cap alternative that runs in Chrome."
        intro="If what you record lives in the browser, you may not need a desktop app. Simple Screen Recorder is a free Chrome extension: every click becomes a smooth zoom, you can add your webcam, and the MP4 is exported on your computer."
        secondaryHref="#why-extension"
        secondaryLabel="Why an extension"
        faqTitle="Questions about Cap"
        faqIntro="Short answers if you are comparing an extension with a desktop app."
        questions={questions}
        closeTitle="Try it on your next browser demo"
        closeCopy="Install the Chrome extension, record a browser flow and export an MP4. Free, no account, nothing uploaded."
        currentHref="/studio/cap-alternative"
        related={related}
      >
        <section className="st-wrap st-loom-block" id="why-extension">
          <AltIntro
            kicker="Setup"
            title="An extension is enough for browser work"
            copy="Cap is a desktop recorder. Simple Screen Recorder installs from the Chrome Web Store."
          />
          <SpecList
            items={[
              ['Setup', 'Small install', setup[0][2]],
              ['Account', 'Nothing to sign up for', setup[1][2]],
              ['Chrome', 'You choose what to share', setup[2][2]],
            ]}
          />
        </section>

        <section className="st-wrap st-loom-block" id="compare-detailed">
          <AltIntro
            kicker="Side by side"
            title="The feature table"
            copy="Based on public information checked in October 2026. Check Cap's website for current plans."
          />
          <CompareTable
            headers={headers}
            rows={rows}
            ariaLabel="SSR vs Cap"
            swipe="Each row lists Simple Screen Recorder, Cap Free Tier and Cap Pro Tier."
          />
        </section>

        <section className="st-wrap st-loom-block" id="features">
          <AltIntro
            kicker="Fit"
            title="What you get, and when to choose Cap"
            copy="Simple Screen Recorder is built for browser walkthroughs. Cap is a desktop recorder with sharing."
          />
          <SpecList
            items={[
              [
                'Zoom',
                'Editable click zooms',
                'Each click becomes a zoom block on the timeline that you can move, resize, delete or add, so viewers see where to look.',
              ],
              [
                'Frame',
                'Backgrounds and webcam',
                'Add a browser frame and a gradient, colour or image background, and keep the webcam bubble adjustable after recording.',
              ],
              [
                'Cap',
                'When Cap is better',
                'Choose Cap if you record desktop apps outside the browser, want instant share links, or prefer open-source software you can self-host.',
              ],
            ]}
          />
        </section>
      </SeoAltPage>
    );
  }
  return (
    <SeoPage
      title="Cap Alternative: Free Chrome Screen Recorder, No Download | Simple Screen Recorder"
      kicker="Comparison · No Desktop Download Required"
      heading="A Cap alternative that runs in Chrome."
      intro="If what you record lives in the browser, you may not need a desktop app. Simple Screen Recorder is a free Chrome extension: every click becomes a smooth zoom, you can add your webcam, and the MP4 is exported on your computer."
      secondaryHref="#why-extension"
      secondaryLabel="Explore Advantages"
      meta={['✓ No desktop app', '✓ Free, no watermark', '✓ No account']}
      faqTitle="Frequently Asked Questions"
      faqIntro="Short answers for people comparing the two."
      questions={questions}
      closeTitle="Try it on your next browser demo"
      closeCopy="Install the Chrome extension, record a browser flow and export an MP4. Free, no account, nothing uploaded."
      related={related}
    >
      <section className="st-wrap st-loom-block" id="why-extension">
        <SectionIntro kicker="Setup" title="Why an extension can be enough" copy="For browser walkthroughs, an extension keeps setup small." />
        <PointGrid items={setup} />
      </section>

      <section className="st-wrap st-loom-block" id="compare-detailed">
        <SectionIntro
          kicker="Comparison Matrix"
          title="SSR vs Cap"
          copy="Based on public information checked in October 2026. Check Cap's website for current plans."
        />
        <CompareTable
          headers={headers}
          rows={rows}
          ariaLabel="SSR vs Cap"
          swipe="Each row lists Simple Screen Recorder, Cap Free Tier and Cap Pro Tier."
        />
      </section>

      <section className="st-wrap st-loom-block" id="features">
        <SectionIntro
          kicker="Core Specs"
          title="What you get, and when to choose Cap"
          copy="Simple Screen Recorder is built for browser walkthroughs. Cap is a desktop recorder with sharing."
        />
        <PointGrid items={features} />
      </section>
    </SeoPage>
  );
}
