import { ArrowUpRight, Star } from 'lucide-react';
import { STORE_MAKER, STORE_REVIEWS } from './storeReviews';
import './reviews-variants.css';

const variants = [
  { id: 'structured', href: '/studio/reviews-1', label: '1 Precise' },
  { id: 'scale', href: '/studio/reviews-2', label: '2 Scale' },
  { id: 'air', href: '/studio/reviews-3', label: '3 Air' },
];

const makerVariants = [
  { id: 'pair', href: '/studio/reviews-1-pair', label: 'Pair' },
  { id: 'intro', href: '/studio/reviews-1-intro', label: 'Intro' },
  { id: 'credit', href: '/studio/reviews-1-credit', label: 'Credit' },
];

function RatingLine() {
  const { rating, ratingCount, users, reviewsUrl } = STORE_REVIEWS;
  const showUsers = users >= 1000;
  return (
    <div className="st-rv-rating">
      <p>
        <Star size={15} fill="currentColor" aria-hidden="true" />
        <span>
          {rating} on Chrome Web Store · {ratingCount} ratings
          {showUsers ? ` · ${users.toLocaleString('en-US')} users` : null}
        </span>
      </p>
      <a href={reviewsUrl} target="_blank" rel="noreferrer">
        Read all reviews <ArrowUpRight size={16} />
      </a>
    </div>
  );
}

function Person({ quote, size = 40 }) {
  return (
    <span className="st-rv-person">
      <img src={quote.avatar} alt="" width={size} height={size} />
      <span>
        <span className="st-rv-name">{quote.name}</span>
        <span className="st-rv-role">
          {quote.role}
          <span aria-hidden="true"> · </span>
          <time dateTime={quote.dateTime}>{quote.date}</time>
        </span>
      </span>
    </span>
  );
}

function Maker({ compact = false, treatment = 'note' }) {
  if (treatment === 'pair') {
    return (
      <div className="st-rv-maker-pair">
        <div className="st-rv-maker-id">
          <img src={STORE_MAKER.avatar} alt={STORE_MAKER.name} width="48" height="48" />
          <div>
            <p className="st-rv-maker-name">{STORE_MAKER.name}</p>
            <p className="st-rv-maker-role">Independent product designer, Amsterdam</p>
          </div>
        </div>
        <div className="st-rv-maker-copy">
          <p>{STORE_MAKER.note}</p>
          <a href="/studio/blog">
            Read the blog <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    );
  }

  if (treatment === 'intro' || treatment === 'credit') {
    return (
      <div className={treatment === 'credit' ? 'st-rv-maker is-credit' : 'st-rv-maker is-intro'}>
        <div className="st-rv-maker-id">
          <img src={STORE_MAKER.avatar} alt={STORE_MAKER.name} width="40" height="40" />
          <div>
            <p className="st-rv-maker-name">{STORE_MAKER.name}</p>
            <p className="st-rv-maker-role">Independent product designer, Amsterdam</p>
            {treatment === 'intro' ? (
              <a href="/studio/blog">
                Read the blog <ArrowUpRight size={16} />
              </a>
            ) : null}
          </div>
        </div>
        {treatment === 'credit' ? (
          <a href="/studio/blog">
            Read the blog <ArrowUpRight size={16} />
          </a>
        ) : null}
      </div>
    );
  }

  return (
    <div className={compact ? 'st-rv-maker is-compact' : 'st-rv-maker'}>
      <img src={STORE_MAKER.avatar} alt={STORE_MAKER.name} width="48" height="48" />
      <div>
        <p className="st-rv-maker-name">{STORE_MAKER.name}</p>
        <p>{STORE_MAKER.note}</p>
        <a href="/studio/blog">
          Read the blog <ArrowUpRight size={16} />
        </a>
      </div>
    </div>
  );
}

function Quote({ quote, size }) {
  return (
    <figure>
      <blockquote>
        <p>{quote.text}</p>
      </blockquote>
      <figcaption>
        <Person quote={quote} size={size} />
      </figcaption>
    </figure>
  );
}

export function ReviewsVariantBar({ current, maker }) {
  const precise = current === 'structured';
  return (
    <div className="st-reviews-switch-stack">
      <nav className="st-reviews-switch" aria-label="Reviews layout variants">
        <a href="/studio#reviews">Current</a>
        <a href="/studio/reviews-left#reviews" aria-current={current === 'left' ? 'page' : undefined}>
          Left
        </a>
        {variants.map((variant) => (
          <a
            key={variant.id}
            href={`${variant.href}#reviews`}
            aria-current={variant.id === current && !maker ? 'page' : undefined}
          >
            {variant.label}
          </a>
        ))}
      </nav>
      {precise ? (
        <nav className="st-reviews-switch is-sub" aria-label="Precise maker block variants">
          {makerVariants.map((variant) => (
            <a
              key={variant.id}
              href={`${variant.href}#reviews`}
              aria-current={variant.id === maker ? 'page' : undefined}
            >
              {variant.label}
            </a>
          ))}
        </nav>
      ) : null}
    </div>
  );
}

export default function HomeReviewsVariant({ variant, maker }) {
  const { quotes } = STORE_REVIEWS;
  const [lead, ...rest] = quotes;

  if (variant === 'scale') {
    return (
      <section id="reviews" data-reviews="scale" aria-labelledby="st-reviews-heading">
        <div className="st-rv-scale-side" data-reveal="">
          <h2 id="st-reviews-heading">
            From people who
            <br />
            already recorded.
          </h2>
          <RatingLine />
        </div>
        <div className="st-rv-scale-quotes" data-reveal="">
          <Quote quote={lead} size={44} />
          <ul>
            {rest.map((quote) => (
              <li key={`${quote.name}-${quote.dateTime}`}>
                <Quote quote={quote} size={32} />
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal="">
          <Maker compact />
        </div>
      </section>
    );
  }

  if (variant === 'air') {
    return (
      <section id="reviews" data-reviews="air" aria-labelledby="st-reviews-heading">
        <div className="st-rv-air-intro" data-reveal="">
          <h2 id="st-reviews-heading">
            From people who
            <br />
            already recorded.
          </h2>
          <RatingLine />
        </div>
        <ul className="st-rv-air-quotes" data-reveal="">
          {quotes.map((quote) => (
            <li key={`${quote.name}-${quote.dateTime}`}>
              <Quote quote={quote} size={40} />
            </li>
          ))}
        </ul>
        <div data-reveal="">
          <Maker />
        </div>
      </section>
    );
  }

  return (
    <section
      id="reviews"
      data-reviews="structured"
      data-maker={maker || undefined}
      aria-labelledby="st-reviews-heading"
    >
      <div className="st-rv-structured-intro" data-reveal="">
        <div className="st-rv-structured-lead">
          <h2 id="st-reviews-heading">
            From people who
            <br />
            already recorded.
          </h2>
          {maker === 'intro' ? <Maker treatment="intro" /> : null}
        </div>
        <RatingLine />
      </div>
      <ul className="st-rv-structured-quotes" data-reveal="">
        {quotes.map((quote) => (
          <li key={`${quote.name}-${quote.dateTime}`}>
            <Quote quote={quote} size={36} />
          </li>
        ))}
      </ul>
      {maker === 'intro' ? null : (
        <div data-reveal="">
          <Maker treatment={maker === 'pair' || maker === 'credit' ? maker : 'note'} />
        </div>
      )}
    </section>
  );
}
