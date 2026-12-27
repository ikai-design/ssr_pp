import SeoAltPage from './SeoAltPage';

const pages = [
  ['/studio/alt/loom-alternative', 'Loom comparison', 'Current /studio/loom-alternative'],
  ['/studio/alt/screen-studio-alternative', 'Screen Studio comparison', 'Current /studio/screen-studio-alternative'],
  ['/studio/alt/cap-alternative', 'Cap comparison', 'Current /studio/cap-alternative'],
  ['/studio/alt/free-chrome-extension', 'Free Chrome extension', 'Current /studio/free-chrome-extension'],
  ['/studio/alt/blog', 'Blog index', 'Current /studio/blog'],
  ['/studio/alt/blog/when-ai-gets-you-to-working-too-fast', 'Article', 'Current article preview'],
];

export default function SeoAltIndex() {
  return (
    <SeoAltPage
      title="Alternative SEO page previews | Simple Screen Recorder"
      kicker="Studio preview"
      heading="A quieter take on the search pages."
      intro="These pages keep the same product facts. The first section is shorter, the comparison reads as a list, and the blog stays a reading page."
      editorial
      demo={false}
    >
      <div className="st-wrap st-alt-index" data-reveal="">
        <ul>
          {pages.map(([href, label, note]) => (
            <li key={href}>
              <a href={href}>
                {label}
                <span>{note}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </SeoAltPage>
  );
}
