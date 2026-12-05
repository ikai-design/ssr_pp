import { ArrowRight, Check, X } from 'lucide-react';
import { COMPARE_CHECKED, COMPARE_COLUMNS, COMPARE_ROWS } from '../../../content/homeCompare';

function CompareValue({ value }) {
  if (value === true) {
    return (
      <>
        <Check aria-hidden="true" size={18} />
        <span className="visually-hidden">Yes</span>
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <X aria-hidden="true" size={18} />
        <span className="visually-hidden">No</span>
      </>
    );
  }
  if (value == null) {
    return (
      <>
        <span aria-hidden="true">—</span>
        <span className="visually-hidden">Not listed</span>
      </>
    );
  }
  return value;
}

/** Honest comparison table + links to the existing compare pages (SPEC §5.8). */
export function CompareSection({ links }) {
  return (
    <section id="compare" className="h-section h-compare-section" aria-labelledby="compare-title">
      <div className="h-container">
        <p className="h-label">[05] Compare</p>
        <h2 id="compare-title" className="h-h2">
          How it compares.
        </h2>
        <p className="h-lead">
          Honest comparisons with the tools people usually look at — including when they are the better choice.
        </p>

        <div className="h-compare" role="region" aria-label="Comparison table" tabIndex={0}>
          <table>
            <caption className="visually-hidden">Simple Screen Recorder compared with Loom, Screen Studio and Cap</caption>
            <thead>
              <tr>
                <td />
                {COMPARE_COLUMNS.map((col) => (
                  <th key={col.key} scope="col" className={col.brand ? 'is-brand' : undefined}>
                    <span className="h-compare__name">{col.name}</span>
                    <span className="h-compare__note">{col.note}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {COMPARE_COLUMNS.map((col) => (
                    <td key={col.key} className={col.brand ? 'is-brand' : undefined}>
                      <CompareValue value={row[col.key]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="h-compare__source">
          Based on public plan information checked in {COMPARE_CHECKED}. Each tool&apos;s pricing page has current limits.
        </p>

        <ul className="h-compare-links">
          {links.map(({ href, title, body }) => (
            <li key={href}>
              <a href={href} className="h-card h-compare-link">
                <span className="h-compare-link__title">
                  {title}
                  <ArrowRight size={16} aria-hidden="true" />
                </span>
                <span className="h-compare-link__body">{body}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
