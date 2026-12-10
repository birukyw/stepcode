# Putting CodeTemar online

Two pieces, both free to start:

| Piece | Host | What it does |
|---|---|---|
| Website (React, Vite) | **Vercel** | Everything you see. **Python runs inside the visitor's browser** (Pyodide), so it needs no server. |
| Code runner (`server/`) | **Render** | Only needed for **Java**. Skip it and Java shows a friendly "not switched on yet" message. |

## 1. Push the code to GitHub

The repo already has a remote called `origin` (`github.com/birukyw/stepcode`). From the project folder:

```bash
git push -u origin main
```

## 2. Deploy the website on Vercel

1. Go to vercel.com, sign in with GitHub, **Add New > Project**, and import the `stepcode` repository.
2. Vercel reads `vercel.json` and detects Vite. Leave the defaults (build `npm run build`, output `dist`).
3. Click **Deploy**. You get a link like `https://stepcode.vercel.app`. Open it on your phone.

Python lessons work straight away. The first Run downloads the Python engine (about 10 MB, cached afterwards).

## 3. (Optional) Deploy the Java runner on Render

1. Go to render.com, sign in with GitHub, **New > Blueprint**, and pick the same repository. Render reads `render.yaml` and builds `server/Dockerfile`.
2. When asked for `ALLOWED_ORIGINS`, enter your Vercel link exactly, with no trailing slash, for example `https://stepcode.vercel.app`. (Separate several sites with commas.)
3. Wait for the deploy. Copy the service address, for example `https://stepcode-runner.onrender.com`. Check `https://stepcode-runner.onrender.com/healthz` shows `{"ok":true,...}`.
4. In Vercel, open the project, **Settings > Environment Variables**, and add `VITE_API_URL` with the Render address (no trailing slash). **Redeploy** so the site picks it up.

Free Render services sleep after a quiet period, so the first Java run after a pause can take about a minute.

## Accounts (login)

Login uses **Supabase** (free). It stores each person's email (as a login) and their progress. Without it the site still works as a guest, saving progress on the device.

1. Go to supabase.com, sign in, **New project**. Pick a name, a database password (save it), and a region close to your users.
2. Open **SQL Editor > New query**, paste the contents of `supabase/schema.sql`, and click **Run**. This creates the progress table and the rules that stop anyone reading another person's row.
3. Open **Project Settings > API**. Copy the **Project URL** and the **anon public** key. (Never use the `service_role` key in the website.)
4. In Vercel, **Settings > Environment Variables**, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, then **Redeploy**.
5. In Supabase, open **Authentication > URL Configuration**. Set **Site URL** to your Vercel link (for example `https://stepcode-blue.vercel.app`) and add the same link plus `/login` under **Redirect URLs**.
6. Open **Authentication > Providers > Email** and decide on **Confirm email**. On: people must click a link in their inbox before logging in (recommended). Off: they can log in instantly.

Supabase's built-in email sender is rate limited (a few emails per hour). Before inviting many users, add your own SMTP sender under **Authentication > Emails > SMTP Settings**.

## Only let signed-in users run Java (recommended)

The Java runner executes code that people type into the site, so the safest setup is to let **only logged-in CodeTemar users** use it. Strangers who find the server address then get a `401` and nothing runs.

1. In Render, open the `stepcode-runner` service, **Environment**, and set:
   - `REQUIRE_LOGIN` = `1`
   - `SUPABASE_URL` = your Supabase project URL
   - `SUPABASE_ANON_KEY` = your Supabase publishable (anon) key
2. Save. Render redeploys the runner.
3. Check `https://<your-runner>/healthz`. It should show `"loginRequired":true`.

The website sends the visitor's login token with every Java run, and the runner asks Supabase whether the token is real (no secrets are stored on the runner). Without a login the editor shows "Java needs an account. Log in, then press Run again."

## How a Java run works

1. The browser sends the code (and any typed input) to `POST /api/run`.
2. The runner saves it, compiles it with `javac`, and shows **compile errors on their own** (with `Main.java:5: error: ...` line numbers).
3. If it compiles, the runner starts the program with a 15 second limit and 128 MB of memory, and sends back everything it printed.
4. **Stop** in the editor drops the request, and the runner kills the program straight away.
5. The first run after a quiet spell can take up to a minute (the free server sleeps), so the editor wakes it as soon as you pick Java and shows a message while it starts.

## Safety notes for the runner

The runner executes code that strangers type into the site. It already has:

- a container with no secrets, run as an unprivileged user,
- a clean environment, a 20 second time limit, 128 MB of Java memory, an output cap and a code size cap,
- a per-visitor rate limit, a cap on simultaneous runs, and CORS limited to your site.

It does **not** block network access from inside the container, so treat it as disposable: never put keys, databases or other services next to it, and never run it on your own computer's network for the public. If abuse appears, set `RUNNER_LANGUAGES` to an empty value on Render or suspend the service. The website keeps working for Python.

## Running locally

```bash
npm install
npm run dev        # site on :3000, runner on :3001
```

## Phone checklist

- Open the Vercel link on the phone. Lessons show three tabs: **Read**, **Code**, **Terminal**. Pressing Run jumps to Terminal.
- "Add to Home Screen" in the browser menu installs it like an app (manifest and icons are included).
