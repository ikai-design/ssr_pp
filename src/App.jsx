import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LandingPageSandbox from './pages/sandbox/LandingPageSandbox';
import LandingPageV2 from './pages/v2/LandingPageV2';
import StudioHome from './pages/studio/StudioPreview';
import PrivacyPolicy from './pages/studio/PrivacyPolicy';
import TermsOfService from './pages/studio/TermsOfService';
import LoomAlternative from './pages/studio/LoomAlternative';
import ScreenStudioAlternative from './pages/studio/ScreenStudioAlternative';
import CapAlternative from './pages/studio/CapAlternative';
import FreeChromeExtension from './pages/studio/FreeChromeExtension';
import BlogIndex from './pages/studio/BlogIndex';
import BlogArticle from './pages/studio/BlogArticle';
import StudioError from './pages/studio/StudioError';

const StudioPreview = import.meta.env.DEV && lazy(() => import('./pages/studio/StudioRoutes'));

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<StudioHome />} />
      {StudioPreview && (
        <Route path="/studio/*" element={<Suspense fallback={null}><StudioPreview /></Suspense>} />
      )}
      <Route path="/v1" element={<LandingPage />} />
      <Route path="/sandbox" element={<LandingPageSandbox />} />
      <Route path="/v2" element={<LandingPageV2 />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />
      <Route path="/privacy/" element={<PrivacyPolicy />} />
      <Route path="/terms" element={<TermsOfService />} />
      <Route path="/terms/" element={<TermsOfService />} />
      <Route path="/loom-alternative" element={<LoomAlternative alt />} />
      <Route path="/loom-alternative/" element={<LoomAlternative alt />} />
      <Route path="/screen-studio-alternative" element={<ScreenStudioAlternative alt />} />
      <Route path="/screen-studio-alternative/" element={<ScreenStudioAlternative alt />} />
      <Route path="/cap-alternative" element={<CapAlternative alt />} />
      <Route path="/cap-alternative/" element={<CapAlternative alt />} />
      <Route path="/free-chrome-extension" element={<FreeChromeExtension alt />} />
      <Route path="/free-chrome-extension/" element={<FreeChromeExtension alt />} />
      <Route path="/blog" element={<BlogIndex alt />} />
      <Route path="/blog/" element={<BlogIndex alt />} />
      <Route path="/blog/when-ai-gets-you-to-working-too-fast" element={<BlogArticle alt />} />
      <Route path="/blog/when-ai-gets-you-to-working-too-fast/" element={<BlogArticle alt />} />
      <Route path="/error" element={<StudioError server />} />
      <Route path="/500" element={<StudioError server />} />
      <Route path="*" element={<StudioError />} />
    </Routes>
  );
}
