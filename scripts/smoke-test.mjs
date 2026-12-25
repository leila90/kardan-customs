import assert from "node:assert/strict";
import {setTimeout as delay} from "node:timers/promises";

const base = process.env.SMOKE_BASE_URL || "http://127.0.0.1:3100";
const canonical = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://kardan-customs.vercel.app").origin;
const slugs = [
    "", "/about", "/case-studies", "/knowledge", "/horizon", "/blog", "/privacy",
    "/blog/customs-clearance-process", "/blog/order-registration-guide", "/blog/customs-tariff-basics",
];
const locales = ["fa", "en"];

for (let attempt = 0; ; attempt++) {
    try {
        const ready = await fetch(`${base}/robots.txt`, {signal: AbortSignal.timeout(2000)});
        if (ready.ok) break;
    } catch (error) {
        if (attempt === 29) throw error;
    }
    assert.ok(attempt < 29, "Server did not become ready");
    await delay(500);
}

async function get(path, status = 200) {
    const response = await fetch(base + path, {redirect: "manual", signal: AbortSignal.timeout(12000)});
    assert.equal(response.status, status, path);
    return response;
}

const robots = await (await get("/robots.txt")).text();
assert.ok(robots.includes(`Sitemap: ${canonical}/sitemap.xml`));
const sitemap = await (await get("/sitemap.xml")).text();
const sitemapUrls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => match[1]);
const expectedUrls = locales.flatMap((locale) => slugs.filter((slug) => slug !== "/horizon").map((slug) => `${canonical}/${locale}${slug}`));
assert.deepEqual(sitemapUrls.sort(), expectedUrls.sort());
assert.match(sitemap, /hreflang="x-default"/);

for (const locale of locales) {
    const isPersian = locale === "fa";
    let homeDescription;
    for (const slug of slugs) {
        const path = `/${locale}${slug}`;
        const response = await get(path);
        const html = await response.text();
        const head = html.split("</head>", 1)[0];
        assert.match(head, new RegExp(`<html[^>]+lang="${locale}"[^>]+dir="${isPersian ? "rtl" : "ltr"}"`), path);
        assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, path);
        assert.equal((html.match(/<main(?:\s|>)/g) || []).length, 1, path);
        assert.ok(head.includes(`rel="canonical" href="${canonical}${path}"`), path);
        assert.ok(head.includes(`hrefLang="x-default" href="${canonical}/fa${slug}"`), path);
        assert.match(head, /property="og:image" content="https?:\/\//, path);
        const description = head.match(/<meta name="description" content="([^"]+)"/)?.[1];
        assert.ok(description, path);
        if (!slug) homeDescription = description;
        else assert.notEqual(description, homeDescription, path);
        assert.match(head, slug === "/horizon" ? /name="robots" content="noindex/ : /name="robots" content="index, follow/, path);
        assert.match(response.headers.get("content-security-policy") || "", /object-src 'none'/, path);
        assert.equal(response.headers.get("x-content-type-options"), "nosniff", path);
        if (!slug) {
            assert.match(html, /aria-labelledby="contact-title"/, path);
            assert.match(html, /id="contact-title"/, path);
            assert.doesNotMatch(html, /wa\.me\/989100000000|ble\.ir\/your_bale_id/, path);
            assert.ok(html.includes(`href="/${locale}/blog"`), path);
        }
    }
}

await get("/en/blog/customs-tariff-basics1", 404);
await get("/fa/no-such-page", 404);
if (process.env.KARDAN_CONTACT_ENABLED !== "1") {
    const response = await fetch(`${base}/api/contact`, {method: "POST", signal: AbortSignal.timeout(5000)});
    assert.equal(response.status, 404);
}
console.log("Passed smoke checks for Persian and English routes, search metadata, headers, and default contact state.");
