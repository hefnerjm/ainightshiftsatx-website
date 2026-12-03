# ROOTS Ministry — Wayside Chapel capacity board

A one-screen information radiator for Wayside Chapel's ROOTS Ministry (Reaching Orphans and Others Through Support),
built on the South Texas Alliance for Orphans "river" model:

| Column | Stream | Shows |
|---|---|---|
| Left | **Upstream — Alliance Prevention Network (APN)** | Trained families, how many are serving an active CPS-referred request, and each request's 6-month follow-up window |
| Middle | **In the river — Foster families** | Families with a current placement (and "how you can help" needs), plus licensed families awaiting placement |
| Right | **Downstream — Don't Go Alone (DGA)** | Mentor families matched with youth aging out, plus trained families ready to match |

Each column shows **active / trained**, how many are **available**, and a
capacity signal (green = ready, amber = below reserve target, red = none available).

## Updating it
Edit **`data/families.js`** — nothing else. Every number on the board is
computed from that file. Set `sample: false` once real families are in.

## Running it
Plain HTML/CSS/JS, no build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8790
```

The page reloads itself every 10 minutes and slowly auto-scrolls long columns,
so it can live on a lobby TV in full-screen (kiosk) mode.

## Privacy
Never put a child's name, photo, school, case number, or CPS details in the
data file. Do not commit real family data to a public repository — host it
behind a login (e.g. Cloudflare Access) if it goes online.
