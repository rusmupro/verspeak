Deno.serve(async (req) => {
  try {
    const robotsContent = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /private
Disallow: /api

Sitemap: https://verspeak.io/api/generateSitemap

# Google
User-agent: Googlebot
Allow: /

# Yandex
User-agent: Yandexbot
Allow: /

# Bing
User-agent: Bingbot
Allow: /

# Crawl delay for other bots
User-agent: *
Crawl-delay: 1
`;

    return new Response(robotsContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=604800',
      },
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});