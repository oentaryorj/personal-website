# Richard Oentaryo: Personal Website

Source for [oentaryorj.github.io/personal-website](https://oentaryorj.github.io/personal-website/), a personal site for Richard Oentaryo, Ph.D., AI/ML leader.

## Stack

Dependency-free static site: semantic HTML, hand-written CSS, vanilla JavaScript. No build step.

## Design

A calm product-page system for phone and desktop:

- Full-bleed tiles alternate white, light gray and black, so rhythm comes from surfaces rather than borders. Light tiles follow the system light or dark appearance; the hero, the market map, research and contact stay dark
- One accent blue for every interactive element and key figure; system type (SF on Apple devices, Geist elsewhere) in two weights, 400 and 600. All text meets WCAG AA contrast, figures noted in `style.css`
- A translucent full-width nav bar with a menu button below 861px; borderless cards with no hover state, since they are not links
- The portrait (`assets/img/richard-cutout.webp`) stands on the black hero over a still neural halo; the neural lattice (`assets/img/contact-neural.webp`) glows behind the closing section
- One signature piece: a still dot-matrix map of Asia (`assets/js/models.js`) with the four live DBS markets lit and Indonesia (earlier work) marked quietly
- Motion is a short fade and rise on entry, driven by IntersectionObserver and added only once the script runs, so content is never hidden if it fails. No scroll handlers, no animation loops. Respects reduced motion, reduced transparency and increased contrast; no horizontal overflow from 320px to 1920px

## Structure

```
index.html
assets/
  css/style.css    # the whole design
  js/site.js       # reveal on entry, menu, discipline tabs, footer year
  js/models.js     # the market map, drawn once
.github/workflows/deploy.yml
```

## Local preview

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Deployment

Pushing to `master` triggers `.github/workflows/deploy.yml`, which publishes the repo root to GitHub Pages (source set to **GitHub Actions**).

## Content

Profile details are sourced from publicly available profiles (LinkedIn, Google Scholar, ResearchGate, GitHub). Update `index.html` directly: there is no CMS or data layer.
