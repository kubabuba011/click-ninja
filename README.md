# Click Rush

A clicks-per-second (CPS) game with Normal / Endless / Practice modes, a settings panel, and a best-score tracker. Built from scratch (no code copied from any other site) so you're free to use, edit, and re-theme it however you like.

## Customize it

- **Click icon**: replace `assets/icon.svg` with your own image (svg, png, or jpg all work — just update the two `src="assets/icon.svg"` references in `index.html` if you change the filename/extension).
- **Click sound**: replace `assets/click.wav` with any short sound file, keeping the filename `click.wav` (or update the `src` on the `<audio>` tag in `index.html` if you rename it).
- **Colors / fonts**: edit the `:root` variables at the top of `style.css`.
- **Title / copy**: edit the text directly in `index.html`.
- **Normal mode length**: change `normalModeSeconds` at the top of `script.js`, or let players change it themselves in the in-game Settings panel.

## Run it locally

Just open `index.html` in a browser — no build step, no dependencies.

## Deploy to GitHub Pages

1. Create a new repo on GitHub and push these files to it (`index.html`, `style.css`, `script.js`, `assets/`).
2. In the repo, go to **Settings → Pages**.
3. Under "Build and deployment", set **Source** to `Deploy from a branch`, pick your default branch (e.g. `main`) and `/ (root)`, then save.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/` within a minute or two.

## Deploy to Cloudflare Pages (pages.dev)

1. Push the same repo to GitHub (see above) — or you can also drag-and-drop deploy without GitHub, see step 4.
2. Go to the Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Pick your repo. Since this is a static site with no build step, set:
   - **Build command**: (leave blank)
   - **Build output directory**: `/`
4. Alternatively, skip GitHub entirely: in the same Pages creation flow choose **Direct Upload** and drag in this folder — Cloudflare will host it immediately and give you a `*.pages.dev` URL.

That's it — no frameworks, no npm install, just static files.
