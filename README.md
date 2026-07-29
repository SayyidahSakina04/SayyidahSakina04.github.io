# sayyidahsakina04.github.io

Personal portfolio site for **Sayyidah Sakina Tul Hussain** — Software Engineer, Lahore, Pakistan.

**Live:** https://sayyidahsakina04.github.io

## Built with

Plain HTML, CSS and vanilla JavaScript. No framework, no dependencies, no build step — the files in this repo are exactly what gets served.

A few deliberate choices:

- **No scroll listeners.** Scroll-spy, entrance animations and the sticky-nav background all run on `IntersectionObserver`, so scrolling stays cheap on low-end devices.
- **Smooth scrolling is pure CSS** (`scroll-behavior` + `scroll-padding-top`), not JS scroll math.
- **Animations respect `prefers-reduced-motion`** and there are zero infinite animations, so nothing repaints while the page sits idle.

## Structure

```
index.html        the whole page — every section lives here
css/style.css     all styling; design tokens at the top
js/main.js        nav, mobile menu, scroll-spy, reveal-on-scroll
images/           profile photo
favicon.svg
robots.txt        points crawlers at the sitemap
sitemap.xml
```

## Running it locally

Open `index.html` in a browser. That's it — no server, no install.

To serve it over HTTP instead (closer to how GitHub Pages delivers it):

```bash
python -m http.server 8000
```

## Editing

**Colours, spacing, fonts** — the `:root` block at the top of `css/style.css`. Change `--accent` and the whole site re-themes.

**Content** — all in `index.html`, one clearly commented section per part of the page (Hero, About, Experience, Projects, Skills, Education, Contact).

**Profile photo** — replace `images/profile.jpg` with a square image. It's mounted as a circle, so anything off-centre will show.

## Deployment

GitHub Pages serves this from `main` at the repository root. Pushing to `main` publishes; there is no build step to wait on.
