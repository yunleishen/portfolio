# Yunlei Shen — Product Designer Portfolio

Static site (no build step). Entry point: `index.html` → `home.html`.

## Deploy on GitHub Pages
1. Create a new repository on GitHub (e.g. `portfolio`).
2. Upload / push the contents of this folder to the repository root (`index.html` must be at the root):
   ```
   git init && git add . && git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<user>/<repo>.git
   git push -u origin main
   ```
3. Repo **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main` / `(root)`.
4. The site goes live at `https://<user>.github.io/<repo>/`.

## Notes
- `.nojekyll` is included so GitHub Pages serves files as-is.
- Fonts (Google Fonts) and React/Babel (unpkg) for one case page load from CDNs, so an internet connection is required.
- All links are relative; the site works under a sub-path or a custom domain.
- Total size ≈ 40 MB (videos, photos and the CV PDF are included).
