// Shared by the Sessions page and the session library.
// Session data lives in its own repo, so a new session needs no site build.
const DATA = 'https://raw.githubusercontent.com/PinkTreeCoffee/thedailybucket-data/main/';

// The ladder. Change a rung here and every session is rescored.
const LADDER = [
  { id: 'sw', name: 'Sand wedge',     rung: 80,  under: true },
  { id: 'gw', name: 'Gap wedge',      rung: 90 },
  { id: 'pw', name: 'Pitching wedge', rung: 100 },
  { id: '9i', name: '9 iron',         rung: 110 },
  { id: '8i', name: '8 iron',         rung: 120 },
  { id: '7i', name: '7 iron',         rung: 130 },
  { id: '6i', name: '6 iron',         rung: 140 },
  { id: '5i', name: '5 iron',         rung: 150 },
  { id: '4i', name: '4 iron',         rung: 160 },
  { id: '7h', name: '7 hybrid',       rung: 170 },
  { id: '5w', name: '5 wood',         rung: 180 },
  { id: '3w', name: '3 wood',         rung: 190 },
  { id: 'd',  name: 'Driver',         rung: 200 }
];
const BY_ID = Object.fromEntries(LADDER.map(c => [c.id, c]));

function parseCsv(text) {
  const rows = [];
  let row = [], cell = '', quoted = false;
  text = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (ch !== '\r') cell += ch;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  const head = rows.shift();
  return rows.filter(r => r.length === head.length).map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

// Where a club clears, given the session's cushion in percent (the monitor's 2% margin
// plus the weather).
function target(club, cushion) {
  return club.under ? club.rung : Math.floor(club.rung * (1 - cushion / 100) + 0.5);
}
function clears(club, carry, cushion) {
  const yards = Math.round(carry);
  return club.under ? yards <= club.rung : yards >= target(club, cushion);
}

// Scores one session: tags every shot and counts balls to clear each club.
function score(rows, cushion) {
  const shots = rows.map(r => ({
    n: Number(r['Shot #']),
    club: r['Club Type'],
    carry: Number(r['Carry Distance']),
    side: Number(r['Side Carry'])
  })).sort((a, b) => a.n - b.n);

  // Each club's best swing that reaches its rung is the CLEARED shot; every other swing is a MISS.
  // Balls counts the swings it took to first reach the rung.
  const clubs = LADDER.map(c => ({ ...c, balls: 0, cleared: null, tries: [] }));
  const state = Object.fromEntries(clubs.map(c => [c.id, c]));
  for (const s of shots) {
    const c = state[s.club];
    if (!c) { s.tag = ''; continue; }
    if (!c.firstClear) c.balls++;
    if (clears(c, s.carry, cushion)) {
      if (!c.firstClear) c.firstClear = s;
      if (!c.cleared || s.carry > c.cleared.carry) c.cleared = s;
    }
  }
  for (const s of shots) {
    const c = state[s.club];
    if (!c) continue;
    if (s === c.cleared) s.tag = 'cleared';
    else { s.tag = 'miss'; c.tries.push(s); }
  }
  const total = clubs.reduce((sum, c) => sum + c.balls, 0);
  const done = clubs.filter(c => c.cleared).length;
  const toClear = clubs.filter(c => c.cleared).reduce((sum, c) => sum + c.balls, 0);   // only the clubs that cleared
  return { shots, clubs, total, toClear, done, leftover: shots.length - total };
}

// Fills in a missing highlight from the channel's latest uploads, by title: "Dec 22 Highlight".
// A video id saved in sessions.json always wins.
async function matchVideos(sessions) {
  const missing = sessions.filter(s => !s.highlight);
  if (!missing.length) return;
  try {
    const videos = (await (await fetch('/api/shorts')).json()).videos || [];
    for (const s of missing) {
      const day = new Date(s.date + 'T12:00:00');
      const title = (day.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' Highlight').toLowerCase();
      const v = videos.find(v => v.title.toLowerCase().startsWith(title) && (!v.published || Math.abs(new Date(v.published) - day) < 60 * 864e5));
      if (v) s.highlight = v.id;
    }
  } catch (e) { /* the page still works without the video */ }
}

// Every session, newest first, each with its scored result.
// no-cache: always check for newer data instead of the browser's saved copy.
async function loadSessions() {
  const sessions = await (await fetch(DATA + 'sessions.json', { cache: 'no-cache' })).json();
  sessions.sort((a, b) => b.date.localeCompare(a.date) || b.file.localeCompare(a.file));
  const [files] = await Promise.all([
    Promise.all(sessions.map(async s => (await fetch(DATA + s.file, { cache: 'no-cache' })).text())),
    matchVideos(sessions)
  ]);
  sessions.forEach((s, i) => {
    s.result = score(parseCsv(files[i]).filter(r => !(s.bad || []).includes(Number(r['Shot #']))), (s.weather && s.weather.cushion) || 0);
  });
  return sessions;
}
function el(id) { return document.getElementById(id); }
function shortDate(d) { return new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); }
