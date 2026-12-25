// QA crawler: BFS over internal links from the homepage of a running server.
// Usage: BASE=http://localhost:3100 node scripts/qa.mjs
const BASE = process.env.BASE || "http://localhost:3100";
const seen = new Set(["/"]); const queue = ["/"];
const results = new Map(); const titles = new Map(); let emDash = 0; const broken = [];
while (queue.length) {
  const batch = queue.splice(0, 12);
  await Promise.all(batch.map(async (path) => {
    try {
      const res = await fetch(BASE + path, { redirect: "manual" });
      const text = await res.text();
      results.set(path, res.status);
      if (res.status !== 200) { broken.push(`${path} -> ${res.status}`); return; }
      if (text.includes("\u2014") || text.includes("\u2013")) { emDash++; broken.push(`EM/EN DASH on ${path}`); }
      const title = (text.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
      if (!titles.has(title)) titles.set(title, []);
      titles.get(title).push(path);
      for (const m of text.matchAll(/href="(\/[^"#?]*)"/g)) {
        let href = m[1];
        if (href.startsWith("/api/") || href.startsWith("/_next/")) continue;
        if (/\.(svg|png|ico|webmanifest|xml|txt|webp|jpg|css|js)$/.test(href)) continue;
        if (!href.endsWith("/") && !href.includes(".")) href += "/";
        if (!seen.has(href)) { seen.add(href); queue.push(href); }
      }
    } catch (e) { broken.push(`${path} -> fetch error ${e.message}`); }
  }));
}
const dupTitles = [...titles.entries()].filter(([, ps]) => ps.length > 1);
console.log(JSON.stringify({
  routesCrawled: results.size,
  status200: [...results.values()].filter((s) => s === 200).length,
  broken, emDashPages: emDash,
  uniqueTitles: titles.size,
  duplicateTitles: dupTitles.map(([t, ps]) => ({ title: t, count: ps.length, sample: ps.slice(0, 4) })),
}, null, 2));
