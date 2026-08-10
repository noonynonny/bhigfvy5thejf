const BLOGGER_URL = "https://simpkarma.blogspot.com/2026/07/the-history-of-simplikarma.html";

export default async function handler() {
try {
const response = await fetch(BLOGGER_URL);

```
    if (!response.ok) {
        return new Response(
            "Blogger returned an error: " + response.status,
            {
                status: response.status,
                headers: {
                    "Content-Type": "text/plain"
                }
            }
        );
    }

    let html = await response.text();

    html = html.replace(
        /<head([^>]*)>/i,
        '<head$1><base href="https://simpkarma.blogspot.com/">'
    );

    html = html.replace(
        /<meta[^>]+http-equiv=["']?refresh["']?[^>]*>/gi,
        ""
    );

    return new Response(html, {
        status: 200,
        headers: {
            "Content-Type": "text/html; charset=UTF-8",
            "Cache-Control": "public, max-age=3600, s-maxage=86400"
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
