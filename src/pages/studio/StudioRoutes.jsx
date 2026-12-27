import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import StudioPreview from './StudioPreview';
import Privacy from './PrivacyPolicy';
import Terms from './TermsOfService';
import LoomAlternative from './LoomAlternative';
import ScreenStudioAlternative from './ScreenStudioAlternative';
import CapAlternative from './CapAlternative';
import FreeChromeExtension from './FreeChromeExtension';
import BlogIndex from './BlogIndex';
import BlogArticle from './BlogArticle';
import ReviewsPermissionPreview from './ReviewsPermissionPreview';
import SeoAltIndex from './SeoAltIndex';
import StudioError from './StudioError';
import './studio.css';
import './internal.css';

export default function StudioRoutes() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const previous = document.title;
    const named = document.querySelector('[data-studio-title]')?.getAttribute('data-studio-title');
    const title = named || document.querySelector('.st-internal h1')?.textContent;
    if (title) document.title = named || title + ' | Simple Screen Recorder';
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
    return () => {
      document.title = previous;
    };
  }, [pathname, hash]);
  return (
    <Routes>
      <Route index element={<StudioPreview />} />
      <Route path="reviews-left" element={<StudioPreview reviewsVariant="left" />} />
      <Route path="reviews-1" element={<StudioPreview reviewsVariant="structured" />} />
      <Route path="reviews-1-pair" element={<StudioPreview reviewsVariant="structured" makerVariant="pair" />} />
      <Route path="reviews-1-intro" element={<StudioPreview reviewsVariant="structured" makerVariant="intro" />} />
      <Route path="reviews-1-credit" element={<StudioPreview reviewsVariant="structured" makerVariant="credit" />} />
      <Route path="reviews-2" element={<StudioPreview reviewsVariant="scale" />} />
      <Route path="reviews-3" element={<StudioPreview reviewsVariant="air" />} />
      <Route path="privacy" element={<Privacy />} />
      <Route path="terms" element={<Terms />} />
      <Route path="loom-alternative" element={<LoomAlternative />} />
      <Route path="screen-studio-alternative" element={<ScreenStudioAlternative />} />
      <Route path="cap-alternative" element={<CapAlternative />} />
      <Route path="free-chrome-extension" element={<FreeChromeExtension />} />
      <Route path="blog" element={<BlogIndex />} />
      <Route path="blog/when-ai-gets-you-to-working-too-fast" element={<BlogArticle />} />
      <Route path="alt" element={<SeoAltIndex />} />
      <Route path="alt/loom-alternative" element={<LoomAlternative alt />} />
      <Route path="alt/screen-studio-alternative" element={<ScreenStudioAlternative alt />} />
      <Route path="alt/cap-alternative" element={<CapAlternative alt />} />
      <Route path="alt/free-chrome-extension" element={<FreeChromeExtension alt />} />
      <Route path="alt/blog" element={<BlogIndex alt />} />
      <Route path="alt/blog/when-ai-gets-you-to-working-too-fast" element={<BlogArticle alt />} />
      <Route path="reviews-preview" element={<ReviewsPermissionPreview />} />
      <Route path="500" element={<StudioError key="500" server />} />
      <Route path="*" element={<StudioError key="404" />} />
    </Routes>
  );
}
