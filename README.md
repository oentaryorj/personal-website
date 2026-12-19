# Richard Oentaryo: Personal Website

Source for [oentaryorj.github.io/personal-website](https://oentaryorj.github.io/personal-website/), the personal site of Richard Oentaryo, Ph.D., forward deployed data science lead.

## Stack

Dependency-free static site: semantic HTML, hand-written CSS, vanilla JavaScript. No build step.

## Design

Black and grey tiles (white and light grey in light mode, following the system setting) with one blue accent. Geist for text, system mono for labels. Type scale of 12, 14, 17, 21, 28, 44 and 56px and up, two weights (400 and 600). Sections are full-bleed tiles with 12px between them.

- Hero: CV-style header with the portrait and four facts at a glance
- Approach, industries, markets: how the work is done, where it has run, and a dot-matrix map of the markets (`models.js`)
- Experience: a timeline whose blue line fills as you read
- Research: themes and selected publications ranked by citations (OpenAlex)
- Contact: an attention-matrix background that scans row by row, only while on screen

Honours reduced motion, light and dark mode, and 44px touch targets on mobile. No horizontal overflow from 320px up. Content shows even if the script never runs.

## Structure

```
index.html
assets/
  css/style.css    # the whole design
  js/site.js       # timeline progress, entry reveals, mobile menu, contact scan, footer year
  js/models.js     # the market map, drawn once
  fonts/ img/ files/
.github/workflows/deploy.yml
```

## Local preview

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Deployment

Pushing to `master` runs `.github/workflows/deploy.yml`, which copies `index.html` and `assets/` to GitHub Pages (source set to **GitHub Actions**).

## Content

Profile details come from public profiles (LinkedIn, Google Scholar, ResearchGate, GitHub). Edit `index.html` directly: there is no CMS or data layer.
