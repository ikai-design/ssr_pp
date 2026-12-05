import { Check, Star } from 'lucide-react';
import { HOME_PROOF } from '../../../content/homeProof';

/** Rating + "no account / no watermark / nothing uploaded" line (SPEC §5.4). */
export function ProofLine({ variant = 'hero' }) {
  const { rating, ratingCount, showRatingCount, users, reviewsUrl, checks } = HOME_PROOF;
  const showUsers = users >= 1000;

  return (
    <p className={`h-proof h-proof--${variant}`}>
      <a
        className="h-proof__rating"
        href={reviewsUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Rated ${rating} out of 5 on Chrome Web Store${showRatingCount ? `, ${ratingCount} ratings` : ''}`}
        data-analytics-id={`${variant}-proof-rating`}
      >
        <Star aria-hidden="true" size={15} />
        {rating} on Chrome Web Store
        {showRatingCount ? ` · ${ratingCount} ratings` : null}
      </a>
      {showUsers ? <span className="h-proof__users">· {users.toLocaleString('en-US')}+ users</span> : null}
      <span className="h-proof__sep" aria-hidden="true" />
      {checks.map((label) => (
        <span key={label} className="h-proof__check">
          <Check aria-hidden="true" size={15} />
          {label}
        </span>
      ))}
    </p>
  );
}
