# The Daily Bucket

One page site for The Daily Bucket golf channel.

- Static site: `index.html`, `images/`, favicons. No build step.
- Deploy on Netlify with the publish directory set to the repo root. Netlify picks up `netlify/functions/shorts.mjs` automatically.
- `/api/shorts` returns the channel's latest YouTube uploads from YouTube's public RSS feed (no API key). Netlify caches it for an hour, so new videos show up within about an hour.
- If the function ever fails, the page falls back to a single YouTube player with the channel's uploads.

## Sessions page

`/sessions/` shows each range bucket scored against the ladder (balls to clear every club).

To add a bucket:

1. Export the session from Rapsodo R-Cloud and save the CSV as `sessions/data/YYYY-MM-DD.csv`.
2. Add an entry to `sessions/data/sessions.json` with the `date` and `file`.
3. After the videos are posted, put the YouTube ids in `highlight` and `full`, and the start second of each shot in `times` (one number per shot, listed by shot number: shot 1 first, whatever order the shots appear in the video). Each shot then links to its swing in the full video.

Each club's best swing that reaches its rung is the cleared shot; every other swing is a miss (there is no extra tag). Balls to clear counts the swings it took to first reach each rung. The shot table follows the full video's order: up the ladder, and within each club the misses shortest carry first, with the cleared shot last.

The rungs are set once at the top of the script in `sessions/index.html`. Changing a rung rescores every session.
