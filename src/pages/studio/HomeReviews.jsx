import { useLocation } from 'react-router-dom';
import { ArrowUpRight, Star } from 'lucide-react';
import { STORE_MAKER, STORE_REVIEWS } from './storeReviews';
import { siteHref } from './studioLinks';

function ReviewsIntro({ rating, ratingCount, users, reviewsUrl, showUsers }) {
  return (
    <div className="st-reviews-intro" data-reveal="">
      <h2 id="st-reviews-heading">
        From people who
        <br />
        already recorded.
      </h2>
      <div className="st-reviews-proof">
        <p className="st-rating">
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
    </div>
  );
}

function ReviewQuotes({ quotes }) {
  return (
    <ul className="st-quotes" data-reveal="">
      {quotes.map((quote) => (
        <li key={`${quote.name}-${quote.dateTime}`}>
          <figure>
            <blockquote>
              <p>{quote.text}</p>
            </blockquote>
            <figcaption>
              <span className="st-quote-person">
                <img className="st-quote-avatar" src={quote.avatar} alt="" width="40" height="40" />
                <span className="st-quote-meta">
                  <span className="st-quote-name">{quote.name}</span>
                  <span className="st-quote-role">{quote.role}</span>
                </span>
              </span>
              <time dateTime={quote.dateTime}>{quote.date}</time>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

function MakerNote({ organized }) {
  const { pathname } = useLocation();
  const blogHref = siteHref(pathname, '/blog/');
  if (organized) {
    return (
      <div className="st-maker" data-reveal="">
        <p>{STORE_MAKER.note}</p>
        <div className="st-maker-id">
          <img src={STORE_MAKER.avatar} alt={STORE_MAKER.name} width="40" height="40" />
          <p className="st-maker-name">{STORE_MAKER.name}</p>
        </div>
        <a href={blogHref}>
          Read the blog <ArrowUpRight size={16} />
        </a>
      </div>
    );
  }

  return (
    <div className="st-maker" data-reveal="">
      <img src={STORE_MAKER.avatar} alt={STORE_MAKER.name} width="56" height="56" />
      <div>
        <p className="st-maker-name">{STORE_MAKER.name}</p>
        <p>{STORE_MAKER.note}</p>
        <a href={blogHref}>
          Read the blog <ArrowUpRight size={16} />
        </a>
      </div>
    </div>
  );
}

export default function HomeReviews({ layout = 'left' } = {}) {
  const { rating, ratingCount, users, reviewsUrl, quotes } = STORE_REVIEWS;
  const showUsers = users >= 1000;
  const organized = layout === 'left';
  const intro = (
    <ReviewsIntro
      rating={rating}
      ratingCount={ratingCount}
      users={users}
      reviewsUrl={reviewsUrl}
      showUsers={showUsers}
    />
  );

  return (
    <section
      id="reviews"
      className={organized ? 'st-reviews-left' : undefined}
      aria-labelledby="st-reviews-heading"
    >
      {organized ? (
        <div className="st-reviews-side">
          {intro}
          <MakerNote organized />
        </div>
      ) : (
        intro
      )}
      <ReviewQuotes quotes={quotes} />
      {organized ? null : <MakerNote organized={false} />}
    </section>
  );
}
