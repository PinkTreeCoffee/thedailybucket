// Returns the latest uploads from The Daily Bucket YouTube channel as JSON.
// Reads YouTube's public RSS feed, so no API key is needed. When the feed is down, reads the
// channel's Shorts page instead (same videos, newest first, but without publish dates).
// Netlify's CDN caches the answer for an hour, so the function runs rarely.
const CHANNEL_ID = "UCsbA9yxnpoWz8hBcoe9dsBQ";

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
   .replace(/&quot;/g, '"').replace(/&#39;/g, "'");

export function parseFeed(xml) {
  const videos = [];
  for (const entry of xml.split("<entry>").slice(1)) {
    const id = (entry.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/) || [])[1];
    const title = (entry.match(/<title>([\s\S]*?)<\/title>/) || [])[1];
    const published = (entry.match(/<published>([^<]+)<\/published>/) || [])[1];
    if (id) videos.push({ id, title: decode(title || ""), published: published || "" });
  }
  return videos;
}

export function parseChannelPage(html) {
  const videos = [];
  for (const part of html.split('"shortsLockupViewModel":{').slice(1)) {
    const id = (part.match(/"entityId":"shorts-shelf-item-([\w-]{11})"/) || [])[1];
    const title = (part.match(/"primaryText":\{"content":("(?:[^"\\]|\\.)*")/) || [])[1];
    if (id && title) videos.push({ id, title: JSON.parse(title), published: "" });
  }
  return videos.slice(0, 15);
}

async function latestVideos() {
  const feed = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`);
  if (feed.ok) return parseFeed(await feed.text());
  const page = await fetch(`https://www.youtube.com/channel/${CHANNEL_ID}/shorts`, { headers: { "Accept-Language": "en-US" } });
  const videos = page.ok ? parseChannelPage(await page.text()) : [];
  if (!videos.length) throw new Error(`YouTube feed returned ${feed.status}, channel page ${page.status}`);
  return videos;
}

export default async () => {
  try {
    const videos = await latestVideos();
    return new Response(JSON.stringify({ videos }), {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=300",
        "Netlify-CDN-Cache-Control": "public, durable, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (err) {
    return new Response(JSON.stringify({ videos: [], error: String(err) }), {
      status: 502,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  }
};

export const config = { path: "/api/shorts" };
