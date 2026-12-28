import { Navigate, type RouteObject } from 'react-router-dom';
import { SiteLayout } from '@/layouts/SiteLayout';
import { ArticleRedirect } from '@/routes/ArticleRedirect';
import { AboutPage } from '@/pages/AboutPage';
import { CookiePolicyPage } from '@/pages/CookiePolicyPage';
import { GccPage } from '@/pages/GccPage';
import { HomePage } from '@/pages/HomePage';
import { IndustriesPage } from '@/pages/IndustriesPage';
import { IndustryPage } from '@/pages/IndustryPage';
import { InsightsPage } from '@/pages/InsightsPage';
import { MethodPage } from '@/pages/MethodPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { PlatformPage } from '@/pages/PlatformPage';
import { PlatformsPage } from '@/pages/PlatformsPage';
import { ProvvexPage } from '@/pages/ProvvexPage';
import { PrivacyPolicyPage } from '@/pages/PrivacyPolicyPage';
import { ServicesPage } from '@/pages/ServicesPage';
import { StandardPage } from '@/pages/StandardPage';
import { StartPage } from '@/pages/StartPage';
import { TermsOfServicePage } from '@/pages/TermsOfServicePage';
import { INDUSTRIES } from '@/features/industries/industries-data';
import { PLATFORMS } from '@/features/platforms/platforms-data';

/** The `.html` file names used by the static version of this site → their React routes. */
const HTML_ALIASES: Record<string, string> = {
  'index.html': '/',
  'services.html': '/services',
  'gcc.html': '/gcc',
  'method.html': '/method',
  'about.html': '/about',
  'standard.html': '/standard',
  'start.html': '/start',
};

const aliasRoutes: RouteObject[] = Object.entries(HTML_ALIASES).map(([path, to]) => ({
  path,
  element: <Navigate to={to} replace />,
}));

/** Previous site's studio URLs → /studio. */
const studioAliasRoutes: RouteObject[] = ['/blogs/login', '/blog/login', '/blog-login', '/admin/blogs'].map((path) => ({
  path,
  element: <Navigate to="/studio" replace />,
}));

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <SiteLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'services', element: <ServicesPage /> },
      { path: 'gcc', element: <GccPage /> },
      { path: 'method', element: <MethodPage /> },
      // Platforms and Industries: an overview plus one page per platform / industry (eager, so they prerender)
      { path: 'platforms', element: <PlatformsPage /> },
      ...PLATFORMS.map(({ slug }) => ({ path: `platforms/${slug}`, element: <PlatformPage slug={slug} /> })),
      { path: 'platforms/provvex', element: <ProvvexPage /> },
      { path: 'industries', element: <IndustriesPage /> },
      ...INDUSTRIES.map(({ slug }) => ({ path: `industries/${slug}`, element: <IndustryPage slug={slug} /> })),
      { path: 'about', element: <AboutPage /> },
      { path: 'standard', element: <StandardPage /> },
      { path: 'start', element: <StartPage /> },
      // Insights: the article page (TipTap) loads on demand
      { path: 'blogs', element: <InsightsPage /> },
      {
        path: 'blogs/:slug',
        lazy: async () => ({ Component: (await import('@/pages/ArticlePage')).ArticlePage }),
      },
      { path: 'blog', element: <Navigate to="/blogs" replace /> },
      { path: 'blog/:slug', element: <ArticleRedirect /> },
      { path: 'article/:slug', element: <ArticleRedirect /> },
      // Legal (old URL variants redirect)
      { path: 'privacy', element: <PrivacyPolicyPage /> },
      { path: 'terms', element: <TermsOfServicePage /> },
      { path: 'cookie-policy', element: <CookiePolicyPage /> },
      { path: 'privacy-policy', element: <Navigate to="/privacy" replace /> },
      { path: 'terms-of-service', element: <Navigate to="/terms" replace /> },
      { path: 'terms-and-conditions', element: <Navigate to="/terms" replace /> },
      ...aliasRoutes,
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  // Insights studio (own layout, not linked from the site); loads on demand
  { path: '/studio', lazy: async () => ({ Component: (await import('@/pages/StudioPage')).StudioPage }) },
  ...studioAliasRoutes,
];

