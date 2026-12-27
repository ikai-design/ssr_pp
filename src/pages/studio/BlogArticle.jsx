import { useLocation } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import SeoPage from './SeoPage';
import SeoAltPage from './SeoAltPage';
import { siteHref } from './studioLinks';

const related = [
  ['/blog', 'Blog'],
  ['/loom-alternative', 'Loom Alternative'],
  ['/screen-studio-alternative', 'Screen Studio Alternative'],
  ['/cap-alternative', 'Cap Alternative'],
  ['/free-chrome-extension', 'Free Chrome Recorder'],
];

export default function BlogArticle({ alt = false } = {}) {
  const { pathname } = useLocation();
  const Shell = alt ? SeoAltPage : SeoPage;
  const shell = alt
    ? {
        title: 'When AI Gets You to “Working” Too Fast — Simple Screen Recorder Blog',
        heading: 'When AI Gets You to “Working” Too Fast',
        editorial: true,
        demo: false,
        currentHref: '/studio/blog/when-ai-gets-you-to-working-too-fast',
        related,
      }
    : {
        title: 'When AI Gets You to “Working” Too Fast — Simple Screen Recorder Blog',
        heading: 'When AI Gets You to “Working” Too Fast',
        intro: 'A camera overlay feature taught me when to stop patching, write down the constraints, and rebuild.',
        related,
        editorial: true,
        demoAfter: true,
      };
  return (
    <Shell
      {...shell}
      lead={
        <>
          <a className="st-seo-back" href={siteHref(pathname, '/blog')} data-reveal="">
            <ChevronLeft size={16} aria-hidden="true" />
            Back to Blog
          </a>
          <p className="st-seo-meta-line" data-reveal="">
            July 2, 2026 • 6 min read
          </p>
        </>
      }
    >
      <article className="st-wrap st-seo-article">
        <div data-reveal="">
          <p>AI can get you to a convincing first version surprisingly fast.</p>
          <p>That changes where the risk sits.</p>
          <p>
            The problem is no longer only getting something to work. It is noticing when “working” is hiding a
            system you can no longer explain.
          </p>
          <p>
            As a product designer, I’ve spent the last few months building a side project:{' '}
            <strong>Simple Screen Recorder</strong>, a local-first Chrome extension for browser walkthroughs and
            product demos. Recently, while building a camera overlay feature, I ran into a trap that I see teams
            falling into everywhere.
          </p>
        </div>

        <hr data-reveal="" />

        <div data-reveal="">
          <h2>1. The First Version Looked "Close Enough"</h2>
          <p>
            The camera overlay feature seemed simple on paper: let users record their webcam in a circular frame
            placed in the corner of their browser window while capturing a tab.
          </p>
          <p>
            I prompted my AI coding assistant. Within minutes, the UI appeared. The camera feed rendered.
            Drag-and-drop worked. I could see myself in a circular bubble in the corner.
          </p>
          <p>
            It worked just well enough to make the worst next step feel entirely reasonable:{' '}
            <em>keep fixing the edge cases as they appear.</em>
          </p>
          <p>But when I started recording, the edge cases multiplied:</p>
          <ul>
            <li>Closing the camera overlay during a recording left the screen layout distorted.</li>
            <li>Changing recording quality settings occasionally reset the camera stream state.</li>
            <li>The preview in the browser looked perfect, but the exported MP4 file sometimes had the webcam out of sync.</li>
          </ul>
          <p>
            Each time I noticed an issue, I sent a new prompt: <em>"Fix the layout distortion when the camera is closed."</em>{' '}
            Or <em>"Ensure the export timing matches the preview."</em>
          </p>
          <p>
            The model solved each localized task. But with every fix, the code grew more complex. Event
            listeners were patched on top of state variables, which were patched on top of DOM manipulation
            hacks. We were resolving local symptoms while introducing system-level fragility.
          </p>
          <p>For a recording tool, visual correctness is not enough.</p>
          <p>
            A user needs to know whether the camera is active, what will appear in the final export, and what
            happens when they change something halfway through a recording.
          </p>
          <p>Otherwise, the feature may work technically — but still feel unsafe to use.</p>
        </div>

        <hr data-reveal="" />

        <div data-reveal="">
          <h2>2. The Trap Was Not Bad Code. It Was Local Optimization.</h2>
          <p>
            We often blame LLMs for "hallucinating" or writing messy code when a codebase gets tangled. But the
            model wasn't failing randomly. It was doing exactly what I asked: solving the micro-problem of the
            moment, inside a system neither of us had fully mapped.
          </p>
          <p>
            In AI-assisted building, the dangerous phase is not when code fails to compile. It’s when it{' '}
            <em>almost</em> works.
          </p>
          <p>
            At that point, each local improvement made the system harder to reason about. The feature looked
            better on the surface. But the cost of changing it safely kept rising.
          </p>
        </div>

        <hr data-reveal="" />

        <div data-reveal="">
          <h2>3. I Stopped Patching and Asked for a Map</h2>
          <p>
            When the cost of explaining the current broken implementation to the AI became higher than the cost
            of rebuilding it, I stopped.
          </p>
          <p>Before changing the code again, I asked the model to help me map the feature:</p>
          <ul>
            <li>What states existed;</li>
            <li>Which component owned each one;</li>
            <li>How the camera stream started and stopped;</li>
            <li>What preview and export shared;</li>
            <li>What had to remain true when the overlay was removed, settings changed, or recording ended.</li>
          </ul>
          <p>
            Writing a specification is often viewed as a slow, pre-AI development process. But in the era of AI,
            a specification is the ultimate lever. Without it, you are feeding the model ambiguity. And when
            ambiguity is expensive, the code it produces will be fragile.
          </p>
        </div>

        <hr data-reveal="" />

        <div data-reveal="">
          <h2>4. The Rollback Was the Productive Move</h2>
          <p>
            Once I had a clearer map of the state flow, I rolled the feature back. I deleted the nested event
            listeners and state patches, returning the code to the last clean, predictable state I could reason
            about.
          </p>
          <blockquote>I rolled back to the last version I could explain.</blockquote>
          <p>
            A rollback isn't a regression. It’s a removal of uncertainty. If you cannot explain why a piece of
            code works, you cannot safely prompt an AI to modify it.
          </p>
          <p>
            The rebuild took less time than I expected. More importantly, the result was easier to explain,
            easier to test, and less fragile when I changed adjacent parts of the recording flow.
          </p>
          <h3>Pseudo-State Lifecycle Flow:</h3>
          <pre>
            <code>{`Overlay mounted
→ request camera stream
→ attach stream to preview
→ attach stream to recording pipeline
→ recording ends or overlay closes
→ stop tracks
→ clear references
→ restore previous layout state`}</code>
          </pre>
        </div>

        <hr data-reveal="" />

        <div data-reveal="">
          <h2>5. Three Rules I Now Use When Building with AI</h2>
          <p>
            This experience forced me to shift how I interact with code generation. If you use AI assistants,
            these three heuristics will save you days of debug cycles:
          </p>
          <h3>
            Rule 1: Describe what must <em>not</em> break, not just what should happen
          </h3>
          <p>
            AI models are highly optimistic—they build for the happy path. When describing a feature, define the
            boundaries:
          </p>
          <ul>
            <li>
              <em>“Closing the camera overlay must restore the prior page grid layout exactly.”</em>
            </li>
            <li>
              <em>“Changing the mic input setting must not reset the webcam stream state.”</em>
            </li>
          </ul>
          <h3>Rule 2: Define the invariant before asking for the fix</h3>
          <p>When you spot a bug, don’t just paste the error. Explain the rule that was violated:</p>
          <ul>
            <li>
              <strong>Weak prompt:</strong> <em>"The camera export timing is off. Fix it."</em>
            </li>
            <li>
              <strong>Stronger prompt:</strong>{' '}
              <em>
                "Preview and export must derive timing from the same source of truth. Inspect the current
                timing flow, identify where they diverge, and propose the smallest change that preserves this
                invariant."
              </em>
            </li>
          </ul>
          <h3>Rule 3: Use stronger reasoning where ambiguity is expensive</h3>
          <p>
            Use your strongest model for system mapping, architecture decisions, failure analysis, and difficult
            debugging. Use faster or cheaper models only after the task is bounded and the acceptance criteria
            are explicit.
          </p>
        </div>

        <hr data-reveal="" />

        <div data-reveal="">
          <h2>6. The Product Lesson: Users Only See "Trust"</h2>
          <p>
            An early tester once described re-recording the same clip repeatedly in another tool because they
            could not tell where its zoom would begin or end until after export.
          </p>
          <p>That changed my definition of “done.”</p>
          <p>
            A feature can technically work and still be too opaque for people to trust. If a setting is active
            but its status is invisible, the user experiences it as randomness.
          </p>
          <p>AI can generate a functional feature in minutes.</p>
          <p>It cannot decide which uncertainty is acceptable for the person using it.</p>
          <p>
            That still requires product judgment: what must remain stable, what users need to see, and where the
            system is allowed to fail.
          </p>
          <p>
            Product quality doesn’t come from the volume of code you generate. It comes from the constraints you
            design.
          </p>
        </div>

        <div className="st-seo-author" data-reveal="">
          <img src="/author-avatar.jpg" alt="Eugene Voroniuk" width="72" height="72" />
          <div>
            <h4>Eugene Voroniuk</h4>
            <p>
              I’m a Senior Product Designer working on activation, monetisation, and the gap between a feature
              that works and a product people can trust. Currently building{' '}
              <a href={siteHref(pathname, '/')}>Simple Screen Recorder</a>.
            </p>
          </div>
        </div>
      </article>
    </Shell>
  );
}
