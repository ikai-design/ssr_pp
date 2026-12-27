export function ContentRow({ title, body, visual, copyFooter, className, id, bareVisual, number, headingLevel = 3 }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article
      id={id}
      className={`v2-content-row${className ? ` ${className}` : ''}`}
    >
      <div className="v2-content-row__copy">
        {number ? <span className="h-label h-step">Step {number}</span> : null}
        <Heading className="v2-content-row__title">
          {title}
        </Heading>
        {body ? <p className="v2-content-row__body v2-body-text">{body}</p> : null}
        {copyFooter ? <div className="v2-content-row__footer">{copyFooter}</div> : null}
      </div>
      {bareVisual ? (
        <div className="v2-content-row__visual v2-content-row__visual--animation">
          {visual}
        </div>
      ) : (
        <div className="v2-content-row__visual">{visual}</div>
      )}
    </article>
  );
}
