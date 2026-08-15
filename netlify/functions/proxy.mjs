const BLOGGER_URL = "https://simpkarma.blogspot.com/2026/07/the-history-of-simplikarma.html";

export default async (request, context) => {
    try {
        // Forward essential headers to Blogger to ensure correct mobile rendering
        const headers = new Headers();
        const userAgent = request.headers.get("user-agent") || "";
        headers.set("User-Agent", userAgent);
        headers.set("Accept", request.headers.get("accept") || "*/*");
        headers.set("Accept-Language", request.headers.get("accept-language") || "en-US,en;q=0.9");

        const response = await fetch(BLOGGER_URL, { headers });

        if (!response.ok) {
            return new Response(
                "Blogger returned an error: " + response.status,
                {
                    status: response.status,
                    headers: { "Content-Type": "text/plain" }
                }
            );
        }

        let html = await response.text();

        // Google Analytics Tag
        const googleAnalyticsTag = `
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-7F53QBJHDG"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-7F53QBJHDG');
</script>`;

        // 1. Inject <base> tag AND Google Analytics tag immediately after <head>
        // We place <base> first to ensure all relative URLs are handled, then GA.
        html = html.replace(
            /<head([^>]*)>/i,
            `<head$1><base href="https://simpkarma.blogspot.com/">${googleAnalyticsTag}`
        );

        // 2. Remove any existing refresh meta tags to prevent loops
        html = html.replace(
            /<meta[^>]+http-equiv=["']?refresh["']?[^>]*>/gi,
            ""
        );

        // 3. Ensure Monetag and other scripts can find the top-level window
        html = html.replace(/if\s*\(window\.top\s*!==\s*window\.self\)/g, "if(false)");

        return new Response(html, {
            status: 200,
            headers: {
                "Content-Type": "text/html; charset=UTF-8",
                "Cache-Control": "public, max-age=3600, s-maxage=86400",
                "X-Frame-Options": "ALLOWALL",
                "Access-Control-Allow-Origin": "*"
            }
        });

    } catch (error) {
        return new Response(
            "Unable to load the Blogger page: " + error.message,
            {
                status: 500,
                headers: { "Content-Type": "text/plain" }
            }
        );
    }
};
