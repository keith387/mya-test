# Corn & soybean season-average price — GitHub + Supabase test

A static website on **GitHub Pages** with sign-in and data from **Supabase**. No other services, no server, no build step.

What it demonstrates:
- **Login** (Supabase Auth): email + password, account sign-up, and email sign-in links.
- **Protected data** (Supabase Postgres + row level security): the forecast, WASDE history and county ARC-CO data are readable only by signed-in users.
- **Per-user data**: each user's farm settings are saved to their own row; nobody else can read or change them.
- **Charts and calculations in the browser** from the database rows.

Data were copied once from the dashboard (Dec 15, 2026). Nothing updates automatically.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole website: sign-in, forecast cards, WASDE chart, ARC-CO vs PLC with saved settings |
| `config.js` | Where you paste your Supabase URL and publishable (anon) key |
| `supabase/schema.sql` | Creates the 4 tables and their access rules |
| `data/forecast.csv` | Current forecast (2 rows) |
| `data/wasde_history.csv` | Every WASDE price projection, 1995/96–2026/27 (1,161 rows) |
| `data/arc_counties.csv` | FSA 2026 ARC-CO benchmarks + 2019–2025 payment history (3,446 rows) |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Setup (about 15 minutes)

### 1. Supabase
1. Create a free project at supabase.com (any name, pick a region near you, save the database password somewhere safe).
2. **SQL Editor → New query**: paste all of `supabase/schema.sql` and click **Run**.
3. **Table Editor**: open each table and use **Insert → Import data from CSV**:
   - `forecast` ← `data/forecast.csv`
   - `wasde_history` ← `data/wasde_history.csv`
   - `arc_counties` ← `data/arc_counties.csv`
   (`user_settings` stays empty; the website fills it.)
4. **Project Settings → API Keys**: copy the **Project URL** and the **publishable / anon** key. Do *not* use the secret / service_role key.

### 2. GitHub
1. Create a new repository (public works on GitHub Free; private needs GitHub Pro for Pages).
2. Upload all files in this folder (keep the `supabase` and `data` folders; `data/` and `supabase/` aren't used by the site but are handy to keep with it).
3. Edit `config.js` in GitHub: paste the URL and anon key, commit.
4. **Settings → Pages**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)` → Save. After a minute the site is at `https://<your-username>.github.io/<repo-name>/`.

### 3. Connect login to the site
In Supabase **Authentication → URL Configuration**:
- **Site URL**: `https://<your-username>.github.io/<repo-name>/`
- **Redirect URLs**: add the same address.

That makes confirmation and sign-in emails send people back to your site.

Optional, in **Authentication → Sign In / Providers**:
- Turn **off** "Allow new users to sign up" to make it invite-only (then add users under **Authentication → Users → Invite**).
- Turn off "Confirm email" while testing if you don't want to click a confirmation email.

## Test checklist
- Open the site signed out: you should see only the sign-in box.
- Create an account, confirm by email, sign in: the forecast and chart appear.
- Change the county and acres, click **Save my settings**, sign out and back in (or on your phone): your settings come back.
- Create a second account: it starts with the defaults, not your settings.
- Optional security check: in a private window, open the browser console on the site and run
  `fetch('<URL>/rest/v1/forecast?select=*', {headers:{apikey:'<anon key>'}}).then(r=>r.json()).then(console.log)`
  — it should return an empty list, because data are only readable after sign-in.

## Notes
- Supabase Free projects pause after about a week with no activity; open the site (or click **Resume project** in Supabase) to wake it.
- The anon key in `config.js` is meant to be public; the access rules in `schema.sql` are what protect the data.
