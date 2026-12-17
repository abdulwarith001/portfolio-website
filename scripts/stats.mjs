import fs from "node:fs";
import path from "node:path";
import process from "node:process";

function loadEnvFile(envPath) {
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(path.resolve(process.cwd(), ".env"));

const API_KEY = process.env.POSTHOG_PERSONAL_API_KEY;
const PROJECT_ID = process.env.POSTHOG_PROJECT_ID;
const API_HOST = (process.env.POSTHOG_API_HOST || "https://eu.posthog.com").replace(/\/+$/, "");

if (!API_KEY || !PROJECT_ID) {
  console.error(
    "Missing POSTHOG_PERSONAL_API_KEY or POSTHOG_PROJECT_ID in .env (or environment)."
  );
  process.exit(1);
}

const daysArg = Number(process.argv[2] || 7);
const days = Number.isFinite(daysArg) && daysArg > 0 ? Math.floor(daysArg) : 7;

const DEFAULT_HOSTS = ["enigmare.xyz", "www.enigmare.xyz"];
const hostArg = process.argv[3]?.trim();

if (hostArg && hostArg !== "all" && !/^[a-zA-Z0-9.-]+(:\d+)?$/.test(hostArg)) {
  console.error(`Invalid host filter: ${hostArg}`);
  process.exit(1);
}

const activeHosts =
  hostArg === "all" ? null : hostArg ? [hostArg] : DEFAULT_HOSTS;

const hostWhere = activeHosts
  ? `AND properties.$host IN (${activeHosts.map((h) => `'${h}'`).join(", ")})`
  : "";
const hostLabel = activeHosts ? activeHosts.join(" / ") : "all hosts";

async function runHogQL(query) {
  const url = `${API_HOST}/api/projects/${PROJECT_ID}/query/`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: {
        kind: "HogQLQuery",
        query,
      },
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`PostHog API ${res.status}: ${body.slice(0, 400)}`);
  }

  const data = await res.json();
  return data.results || [];
}

function printSection(title, rows, formatter) {
  console.log(`\n=== ${title} ===`);
  if (!rows.length) {
    console.log("  (no data yet)");
    return;
  }
  for (const row of rows) {
    console.log(`  ${formatter(row)}`);
  }
}

async function main() {
  console.log(
    `PostHog Stats — Last ${days} day${days === 1 ? "" : "s"} | Host: ${hostLabel} (Project ${PROJECT_ID})`
  );

  const [overview, pages, locations, referrers, refTags, actions, recent] = await Promise.all([
    runHogQL(`
      SELECT
        count(DISTINCT distinct_id) AS visitors,
        countIf(event = '$pageview') AS pageviews,
        countIf(event NOT LIKE '$%') AS custom_events
      FROM events
      WHERE timestamp >= now() - INTERVAL ${days} DAY
        ${hostWhere}
    `),
    runHogQL(`
      SELECT
        coalesce(nullIf(properties.$pathname, ''), nullIf(properties.path, ''), '/') AS page,
        count() AS views,
        count(DISTINCT distinct_id) AS unique_visitors
      FROM events
      WHERE event = '$pageview'
        AND timestamp >= now() - INTERVAL ${days} DAY
        ${hostWhere}
      GROUP BY page
      ORDER BY views DESC
      LIMIT 15
    `),
    runHogQL(`
      SELECT
        coalesce(nullIf(properties.$geoip_country_name, ''), 'Unknown') AS country,
        coalesce(nullIf(properties.$geoip_city_name, ''), 'Unknown') AS city,
        count(DISTINCT distinct_id) AS visitors,
        count() AS views
      FROM events
      WHERE event = '$pageview'
        AND timestamp >= now() - INTERVAL ${days} DAY
        ${hostWhere}
      GROUP BY country, city
      ORDER BY visitors DESC, views DESC
      LIMIT 15
    `),
    runHogQL(`
      SELECT
        coalesce(nullIf(properties.$referring_domain, ''), 'Direct') AS referrer,
        count(DISTINCT distinct_id) AS visitors,
        count() AS views
      FROM events
      WHERE event = '$pageview'
        AND timestamp >= now() - INTERVAL ${days} DAY
        ${hostWhere}
      GROUP BY referrer
      ORDER BY visitors DESC, views DESC
      LIMIT 10
    `),
    runHogQL(`
      SELECT
        properties.referral_tag AS ref_tag,
        count(DISTINCT distinct_id) AS visitors,
        count() AS events
      FROM events
      WHERE properties.referral_tag IS NOT NULL
        AND properties.referral_tag != ''
        AND timestamp >= now() - INTERVAL ${days} DAY
        ${hostWhere}
      GROUP BY ref_tag
      ORDER BY visitors DESC, events DESC
      LIMIT 15
    `),
    runHogQL(`
      SELECT
        event,
        coalesce(nullIf(properties.project, ''), nullIf(properties.label, ''), nullIf(properties.url, ''), '-') AS detail,
        count() AS total
      FROM events
      WHERE event IN (
        'cv_clicked',
        'hire_modal_opened',
        'hire_form_submitted',
        'email_copied',
        'ollama_cmd_copied',
        'outbound_link_clicked'
      )
        AND timestamp >= now() - INTERVAL ${days} DAY
        ${hostWhere}
      GROUP BY event, detail
      ORDER BY total DESC
      LIMIT 20
    `),
    runHogQL(`
      SELECT
        distinct_id,
        timestamp,
        event,
        coalesce(nullIf(properties.$pathname, ''), nullIf(properties.path, ''), '-') AS path,
        coalesce(nullIf(properties.$geoip_city_name, ''), '-') AS city,
        coalesce(nullIf(properties.$geoip_country_code, ''), '-') AS country,
        coalesce(nullIf(properties.referral_tag, ''), '-') AS ref_tag,
        coalesce(nullIf(properties.$referring_domain, ''), 'Direct') AS referrer,
        coalesce(nullIf(properties.project, ''), nullIf(properties.label, ''), nullIf(properties.url, ''), '-') AS detail,
        toFloatOrNull(toString(properties.$prev_pageview_duration)) AS leave_duration_s,
        toFloatOrNull(toString(properties.$prev_pageview_max_scroll_percentage)) AS max_scroll
      FROM events
      WHERE timestamp >= now() - INTERVAL ${days} DAY
        AND event NOT IN ('$web_vitals', '$autocapture')
        ${hostWhere}
      ORDER BY timestamp DESC
      LIMIT 250
    `),
  ]);

  const [visitors = 0, pageviews = 0, customEvents = 0] = overview[0] || [];
  console.log(`\n=== Overview ===`);
  console.log(`  Unique visitors : ${visitors}`);
  console.log(`  Pageviews       : ${pageviews}`);
  console.log(`  Custom events   : ${customEvents}`);

  printSection("Top Pages & Case Studies", pages, ([page, views, uniq]) =>
    `${page} — ${views} views (${uniq} unique)`
  );

  printSection("Locations (Country / City)", locations, ([country, city, uniq, views]) =>
    `${country} (${city}) — ${uniq} unique, ${views} views`
  );

  printSection("Referrers", referrers, ([ref, uniq, views]) =>
    `${ref} — ${uniq} unique, ${views} views`
  );

  printSection("Company / ?ref= Tags", refTags, ([tag, uniq, evts]) =>
    `?ref=${tag} — ${uniq} unique, ${evts} events`
  );

  printSection("Recruiter Actions", actions, ([ev, detail, total]) =>
    `${ev} [${detail}] — ${total}`
  );

  const byVisitor = new Map();
  for (const row of recent) {
    const [
      distinctId,
      ts,
      ev,
      p,
      city,
      country,
      refTag,
      referrer,
      detail,
      leaveDurationS,
      maxScroll,
    ] = row;
    if (!byVisitor.has(distinctId)) {
      byVisitor.set(distinctId, {
        city,
        country,
        refTag: refTag !== "-" ? refTag : null,
        referrer,
        maxScroll: null,
        leaveDurationSec: 0,
        allTimestamps: [],
        events: [],
      });
    }
    const entry = byVisitor.get(distinctId);
    if (!entry.refTag && refTag !== "-") entry.refTag = refTag;
    if (entry.city === "-" && city !== "-") entry.city = city;
    if (entry.country === "-" && country !== "-") entry.country = country;
    if (entry.referrer === "Direct" && referrer !== "Direct") entry.referrer = referrer;

    const ms = new Date(ts).getTime();
    if (Number.isFinite(ms)) entry.allTimestamps.push(ms);

    if (typeof maxScroll === "number" && Number.isFinite(maxScroll)) {
      const pct = Math.min(100, Math.max(0, Math.round(maxScroll * 100)));
      if (entry.maxScroll === null || pct > entry.maxScroll) {
        entry.maxScroll = pct;
      }
    }

    if (typeof leaveDurationS === "number" && Number.isFinite(leaveDurationS) && leaveDurationS > 0) {
      entry.leaveDurationSec += leaveDurationS;
    }

    if (ev !== "$pageleave") {
      entry.events.push({ ts, ev, p, detail });
    }
  }

  const formatDuration = (totalSecs) => {
    const secs = Math.max(0, Math.round(totalSecs));
    if (secs < 60) return `${secs}s`;
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return rem ? `${mins}m ${rem}s` : `${mins}m`;
  };

  const journeys = Array.from(byVisitor.values())
    .filter((v) => v.events.length > 0)
    .slice(0, 10);

  printSection("Visitor Journeys (Last 10 Visitors)", journeys, (v) => {
    const ordered = [...v.events].reverse();
    const minTs = Math.min(...v.allTimestamps);
    const maxTs = Math.max(...v.allTimestamps);
    const spanSecs = Number.isFinite(maxTs - minTs) ? (maxTs - minTs) / 1000 : 0;
    const durationSecs = v.leaveDurationSec > 0 ? v.leaveDurationSec : spanSecs;
    const duration = durationSecs > 0 ? formatDuration(durationSecs) : "<1s (no leave yet)";
    const lastSeen = String(ordered[ordered.length - 1].ts).replace("T", " ").slice(0, 16);
    const loc = `${v.city}, ${v.country}`;
    const refPart = v.refTag ? ` | ref=${v.refTag}` : "";
    const scrollPart = v.maxScroll !== null ? ` | scrolled ${v.maxScroll}%` : "";
    const steps = ordered.map(({ ev, p, detail }) => {
      if (ev === "$pageview") return p;
      return detail !== "-" ? `${ev}(${detail})` : ev;
    });
    return `${lastSeen} | ${loc}${refPart} | via ${v.referrer} | ${duration}${scrollPart}\n    ↳ ${steps.join(" → ")}`;
  });

  const visibleRecent = recent.filter(([, , ev]) => ev !== "$pageleave").slice(0, 15);
  printSection(
    "Recent Activity (Last 15)",
    visibleRecent,
    ([, ts, ev, p, city, country, refTag, , detail]) => {
      const time = String(ts).replace("T", " ").slice(0, 19);
      const loc = `${city}, ${country}`;
      const refPart = refTag !== "-" ? ` | ref=${refTag}` : "";
      const detailPart = detail !== "-" ? ` | ${detail}` : "";
      return `${time} | ${loc}${refPart} | ${ev} (${p})${detailPart}`;
    }
  );
}

main().catch((err) => {
  console.error("Failed to fetch PostHog stats:", err.message);
  process.exit(1);
});
