
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function aheadOfYouMetaPlugin(): Plugin {
  const env =
    (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env || {};
  const siteHint = [env.SITE_NAME, env.URL, env.DEPLOY_PRIME_URL, env.DEPLOY_URL]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  const isAheadOfYouBuild =
    siteHint.includes('ahedofyou') ||
    siteHint.includes('aheadofyou') ||
    siteHint.includes('ahead-of-you') ||
    siteHint.includes('od-lefanayich') ||
    siteHint.includes('odlefanayich');

  return {
    name: 'ahead-of-you-meta',
    transformIndexHtml(html) {
      if (!isAheadOfYouBuild) return html;

      const rawOrigin = env.URL || 'https://ahedofyou.netlify.app';
      const siteOrigin = rawOrigin.replace(/\/+$/, '');
      const title = 'עוֹד לְפָנַיִךְ | תוכנית לנשים 60+ | בין לבין';
      const ogTitle = 'עוֹד לְפָנַיִךְ | תוכנית לנשים 60+ מבית בין לבין';
      const description =
        'סדרת 4 מפגשי בוטיק לנשים בגילאי 60+ בכפר סבא, המשלבת תוכן מקצועי, מעגלי שיח, כלי NLP יישומיים וחברותא טובה — מבית בין לבין.';
      const imageUrl = `${siteOrigin}/logos/ahead-of-you.png`;

      return html
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
        .replace(
          /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
          `<meta name="description" content="${description}" />`
        )
        .replace(
          /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
          `<meta property="og:title" content="${ogTitle}" />`
        )
        .replace(
          /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
          `<meta property="og:description" content="${description}" />`
        )
        .replace(
          /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
          `<meta property="og:image" content="${imageUrl}" />\n    <meta property="og:image:secure_url" content="${imageUrl}" />\n    <meta property="og:image:type" content="image/png" />\n    <meta property="og:url" content="${siteOrigin}/" />`
        )
        .replace(
          /<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/?>/,
          `<meta property="og:image:width" content="450" />`
        )
        .replace(
          /<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/?>/,
          `<meta property="og:image:height" content="450" />\n    <meta name="twitter:card" content="summary_large_image" />\n    <meta name="twitter:title" content="${ogTitle}" />\n    <meta name="twitter:description" content="${description}" />\n    <meta name="twitter:image" content="${imageUrl}" />`
        )
        .replace(
          /<link\s+rel="icon"[^>]*>/,
          `<link rel="icon" type="image/png" href="/logos/ahead-of-you.png">`
        )
        .replace(
          /<link\s+rel="apple-touch-icon"\s+href="[^"]*">/,
          `<link rel="apple-touch-icon" href="/logos/ahead-of-you.png">`
        )
        .replace(
          /<link\s+rel="apple-touch-icon-precomposed"\s+href="[^"]*">/,
          `<link rel="apple-touch-icon-precomposed" href="/logos/ahead-of-you.png">`
        )
        .replace(
          /<meta\s+name="apple-mobile-web-app-title"\s+content="[^"]*">/,
          `<meta name="apple-mobile-web-app-title" content="עוד לפנייך">`
        )
        .replace(
          /<meta\s+name="application-name"\s+content="[^"]*">/,
          `<meta name="application-name" content="עוד לפנייך">`
        )
        .replace(
          /<link\s+rel="preload"\s+as="image"[^>]*>/,
          `<link rel="preload" as="image" href="/logos/ahead-of-you.png" type="image/png">`
        );
    },
  };
}

export default defineConfig({
  plugins: [react(), aheadOfYouMetaPlugin()],
  build: {
    target: ['es2019', 'safari13']
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
    allowedHosts: true,
    hmr: false
  }
});
