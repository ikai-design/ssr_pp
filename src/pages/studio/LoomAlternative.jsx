import SeoPage, { CompareTable, PointGrid, SectionIntro } from './SeoPage';
import SeoAltPage, { AltIntro, SpecList } from './SeoAltPage';

const related = [
  ['/blog', 'Blog'],
  ['/', 'Main Home'],
  ['/screen-studio-alternative/', 'Screen Studio Alternative'],
  ['/cap-alternative/', 'Cap Alternative'],
  ['/free-chrome-extension/', 'Free Chrome Recorder'],
];

const headers = ['Parameters', 'Simple Screen Recorder', 'Loom Free Tier', 'Loom Business'];

const rows = [
  ['Monthly Price', <strong>Free</strong>, '$0 / month', 'Paid, per user'],
  ['Video length', <strong>No plan cap</strong>, '5 minutes', 'Longer'],
  ['Auto zoom on clicks', '✓ Yes, editable on a timeline', '✗ No', 'On higher plans'],
  ['Webcam', '✓ Yes, editable after recording', '✓ Yes', '✓ Yes'],
  ['Share by link', '✗ No, you share the MP4', '✓ Yes', '✓ Yes'],
  ['Comments and viewer analytics', '✗ No', '✓ Yes', '✓ Yes'],
  ['No Account Sign-up', '✓ Yes', '✗ No', '✗ No'],
  ['Security Model', <strong>On your device</strong>, 'Cloud Storage', 'Cloud Storage'],
  ['Browser frames & Shadows', '✓ Yes (Built-in)', '✗ No', '✗ No'],
  ['Video Trim & Cuts', '✓ Yes', '✓ Yes', '✓ Yes'],
];

const differences = [
  [
    'Price & Limits',
    'No plan caps',
    "Loom's free plan limits recording length and the number of videos. Simple Screen Recorder has no paid plan, so there is no plan-based cap on length or count.",
  ],
  [
    'Privacy & Control',
    'Local-First Storage',
    'Loom stores every recording in its cloud. Simple Screen Recorder exports on your computer, so internal tools and client work never leave your machine.',
  ],
  [
    'High-End Polish',
    'Editable click zooms',
    'Every click becomes a smooth zoom that you can move, resize or delete on a timeline, so viewers always see where to look.',
  ],
];

const when = [
  [
    'Share link',
    'You need a share link',
    'Loom gives every recording a hosted link with comments and viewer analytics. Simple Screen Recorder gives you an MP4 that you upload to Slack, Drive, Notion or email yourself.',
  ],
  [
    'Teams',
    'Your team already lives in Loom',
    'Shared libraries, permissions and integrations matter for large teams. Simple Screen Recorder is a personal tool without a workspace.',
  ],
  [
    'SSR',
    'Choose Simple Screen Recorder when…',
    'you want a polished demo with click zooms, a clean frame and an editable webcam, the recording must stay on your computer, or you do not want another account and subscription.',
  ],
];

const questions = [
  [
    'Why is Simple Screen Recorder free?',
    'Recording, editing and export run on your own computer, so there are no server costs to pass on. It is an independent product made by a product designer, and there is no paid plan today.',
  ],
  [
    'How do I save and share my videos?',
    'When you stop recording, the editor opens in a new tab. Click Export to save an MP4 to your computer, then upload it wherever you need: Slack, Notion, Jira, Google Drive or email. There are no hosted share links.',
  ],
  [
    'Does it support audio recording?',
    'Yes. You can record your microphone together with tab or system audio, and turn the microphone and camera on or off before you start.',
  ],
  ['Is there a watermark?', 'No. Exports have no watermark or logo.'],
];

export default function LoomAlternative({ alt = false } = {}) {
  if (alt) {
    return (
      <SeoAltPage
        title="Free Loom Alternative for Chrome — Local MP4, No Account | Simple Screen Recorder"
        kicker="Loom"
        heading="A free Loom alternative for polished videos you keep."
        intro="Simple Screen Recorder is a free Chrome extension: every click becomes a smooth zoom, your webcam stays editable, and the MP4 is saved to your computer. No account, no watermark, nothing uploaded."
        secondaryHref="#compare-detailed"
        secondaryLabel="See the comparison"
        faqTitle="Questions about Loom"
        faqIntro="Short answers if you are comparing the two."
        questions={questions}
        closeTitle="Try it on your next demo"
        closeCopy="Install the Chrome extension, record a browser flow and export an MP4. Free, no account, nothing uploaded."
        currentHref="/studio/loom-alternative"
        related={related}
      >
        <section className="st-wrap st-loom-block" id="why-migrate">
          <AltIntro
            kicker="The difference"
            title="Loom shares a link. This keeps a file."
            copy="Loom is built for a hosted video. Simple Screen Recorder is built for a clean MP4 you control."
          />
          <SpecList
            items={[
              [
                'Price',
                'No plan caps',
                "Loom's free plan limits recording length and the number of videos. Simple Screen Recorder has no paid plan, so there is no plan-based cap on length or count.",
              ],
              [
                'Privacy',
                'Stays on your computer',
                'Loom stores every recording in its cloud. Simple Screen Recorder exports on your computer, so internal tools and client work never leave your machine.',
              ],
              [
                'Polish',
                'Editable click zooms',
                'Every click becomes a smooth zoom that you can move, resize or delete on a timeline, so viewers always see where to look.',
              ],
            ]}
          />
        </section>

        <section className="st-wrap st-loom-block" id="compare-detailed">
          <AltIntro
            kicker="Side by side"
            title="The feature table"
            copy="Based on public plan information checked in October 2026. Check Loom's pricing page for current limits."
          />
          <CompareTable
            headers={headers}
            rows={rows}
            ariaLabel="Feature-by-Feature Comparison"
            swipe="Each row lists Simple Screen Recorder, Loom Free Tier and Loom Business."
          />
        </section>

        <section className="st-wrap st-loom-block" id="features">
          <AltIntro
            kicker="When to use which"
            title="When Loom is the better choice"
            copy="Pick the tool that fits the job. Loom is stronger when the video lives in a team workspace."
          />
          <SpecList
            items={when.map(([label, title, copy]) => [label === 'SSR' ? 'This tool' : label, title, copy])}
          />
        </section>
      </SeoAltPage>
    );
  }
  return (
    <SeoPage
      title="Free Loom Alternative for Chrome — Local MP4, No Account | Simple Screen Recorder"
      kicker="Comparison · Free Loom Alternative"
      heading="A free Loom alternative for polished videos you keep."
      intro="Simple Screen Recorder is a free Chrome extension: every click becomes a smooth zoom, your webcam stays editable, and the MP4 is saved to your computer. No account, no watermark, nothing uploaded."
      secondaryHref="#compare-detailed"
      secondaryLabel="Compare Detailed"
      meta={['✓ No Signup Required', '✓ Windows, macOS, Linux, ChromeOS', '✓ No watermark']}
      faqTitle="Questions about switching from Loom"
      faqIntro="Short answers for people comparing the two."
      questions={questions}
      closeTitle="Try it on your next demo"
      closeCopy="Install the Chrome extension, record a browser flow and export an MP4. Free, no account, nothing uploaded."
      related={related}
    >
      <section className="st-wrap st-loom-block" id="why-migrate">
        <SectionIntro
          kicker="The Comparison"
          title="Where the two tools differ"
          copy="Loom is optimised for sharing a quick video by link. Simple Screen Recorder is optimised for a clean video file you control."
        />
        <PointGrid items={differences} />
      </section>

      <section className="st-wrap st-loom-block" id="compare-detailed">
        <SectionIntro
          kicker="SSR vs Loom"
          title="Feature-by-Feature Comparison"
          copy="Based on public plan information checked in October 2026. Check Loom's pricing page for current limits."
        />
        <CompareTable
          headers={headers}
          rows={rows}
          ariaLabel="Feature-by-Feature Comparison"
          swipe="Each row lists Simple Screen Recorder, Loom Free Tier and Loom Business."
        />
      </section>

      <section className="st-wrap st-loom-block" id="features">
        <SectionIntro
          kicker="When to use which"
          title="When Loom is the better choice"
          copy="Pick the tool that fits the job. Loom is stronger when the video lives in a team workspace."
        />
        <PointGrid items={when} />
      </section>
    </SeoPage>
  );
}
