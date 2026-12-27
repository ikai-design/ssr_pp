import { Header, Footer } from './Shared';
import HomeReviews from './HomeReviews';
import './studio.css';

export default function ReviewsPermissionPreview() {
  return (
    <div className="studio st-internal" data-studio-title="Reviews permission preview">
      <Header />
      <main className="st-wrap st-reviews-preview">
        <HomeReviews />
      </main>
      <Footer />
    </div>
  );
}
