import createMiddleware from 'next-intl/middleware';
 
export default createMiddleware({
  locales: ['en', 'de', 'hr', 'it'],
  defaultLocale: 'en',
  localePrefix: 'always',
  // Page metadata emits hreflang, with English as x-default.
  // The middleware header pointed x-default at "/" which only redirects.
  alternateLinks: false,
});
 
export const config = {
  matcher: ['/', '/(de|en|hr|it)/:path*']
};