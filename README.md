# The Daily Bucket

One page site for The Daily Bucket golf channel.

- Static site: `index.html`, `images/`, favicons. No build step.
- Deploy on Netlify with the publish directory set to the repo root. Netlify picks up `netlify/functions/shorts.mjs` automatically.
- `/api/shorts` returns the channel's latest YouTube uploads for the Sessions pages, from YouTube's public RSS feed, or from the channel page when the feed is down (no API key). Netlify caches it for an hour.
- The front page shows one video: YouTube's player for the channel's uploads, which always starts with the newest.

## Sessions page

`/sessions/` shows each range bucket scored against the ladder (balls to clear every club).

The data is in its own repo, PinkTreeCoffee/thedailybucket-data, and the page reads it from there each time it opens. Adding a bucket needs no change or Netlify build here; that repo's README has the steps.

A session with no saved `highlight` id picks up its video from `/api/shorts` when the YouTube title starts with the session date, like "Dec 22 Highlight".

Each club's best swing that reaches its rung is the cleared shot; every other swing is a miss (there is no extra tag). Balls to clear counts the swings it took to first reach each rung. The shot table follows the full video's order: up the ladder, and within each club the misses shortest carry first, with the cleared shot last.

The rungs are set at the top of `sessions/sessions.js` (Sessions and the library) and in `distances/index.html`. Changing a rung rescores every session.

## Shared pieces

- `app.css`: every section fills the screen and snaps, plus the quick fade between pages.
- `swipe.js`: swipe or arrow keys. The order is Club Distances, the newest session, then older sessions.
- `/sessions/library/`: stats across all sessions, reached from the button on Sessions (not in the top tabs).
- `translate.js`: Japanese, Korean and Chinese for every page, picked in the footer. New English text shows in English until a line is added there.
