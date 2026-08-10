const BLOGGER_URL =
"https://simpkarma.blogspot.com/2026/07/the-history-of-simplikarma.html";

export default async function handler() {
try {
const response = await fetch(BLOGGER_URL, {
headers: {
"User-Agent":
"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/151 Safari/537.36"
}
});

```
    if (!response.ok) {
        return new Response(
            `Blogger returned HTTP ${response.status}`,
            {
                status: response.status,
                headers: {
                    "Content-Type": "text/plain"
                }
            }
        );
    }

    let html = await response.text();

    // Make relative URLs work correctly
    html = html.replace(
        /<head([^>]*)>/i,
        '<head$1><base href="https://simpkarma.blogspot.com/">'
    );

    // Remove refresh redirects
    html = html.replace(
        /<meta[^>]+http-equiv=["']?refresh["']?[^>]*>/gi,
        ""
    );

    return new Response(html, {
        status: 200,
        headers: {
            "Content-Type": "text/html; charset=UTF-8",
            "Cache-Control":
                "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
            "Netlify-CDN-Cache-Control":
                "public, max-age=86400, stale-while-revalidate=604800"
        }
    });

} catch (error) {
    return new Response(
        "Unable to load the Blogger page.",
        {
            status: 500,
            headers: {
                "Content-Type": "text/plain"
            }
        }
    );
}
```

}
