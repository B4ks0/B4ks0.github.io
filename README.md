# Josua Setdefit Tambanaung: personal website

A minimal, academic-style personal site built with HTML, CSS, and a small amount of JavaScript. It is ready for GitHub Pages.

## Add a profile photo

The sidebar shows the initials "JT". To use a photo, save a square image as `assets/profile.jpg` and replace `<div class="avatar" aria-hidden="true">JT</div>` in `index.html` with:

```html
<img class="avatar" src="assets/profile.jpg" alt="Josua Setdefit Tambanaung">
```

## Publish with GitHub Pages

1. Push this repository to GitHub.
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select **main** and **/ (root)**, then save.

For the homepage URL `https://B4ks0.github.io/`, the GitHub repository must be named **B4ks0.github.io**. If you publish from a differently named repository, the URL will include that repository name, and you must update `sitemap.xml` and `robots.txt`.

## Edit the site

Open `index.html` to change text, links, and case studies. Change colors, spacing, and typography in `style.css`. `cv.html` is the CV page; its "Download PDF" button prints it with a print-only layout. `script.js` controls the mobile menu, the footer year, the Hire me form (it opens the visitor's email app; no server needed), and the EN/ID language switch. English text lives in the HTML; Indonesian translations live in `i18n.js`, keyed by each element's `data-i18n` attribute. When you change English text, update the matching entry in `i18n.js`. No build step is needed.
