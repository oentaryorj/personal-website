# Richard Oentaryo: Personal Website

Source for [oentaryorj.github.io/personal-website](https://oentaryorj.github.io/personal-website/), a personal site for Richard Oentaryo, Ph.D., AI/ML leader.

## Stack

Dependency-free static site: semantic HTML, hand-written CSS, vanilla JavaScript. No build step.

## Design

Quiet and cinematic: one true-black ground, one blue accent (a blue-to-cyan gradient only on the hero word and the main button), one typeface (Geist), mono for labels. Every section of the original content is kept.

- Hero: 640 points (canvas 2D, no library) scatter in the dark and settle into a sphere around the portrait as the pinned hero scrolls; the loop runs only while the hero is on screen
- Approach: a pinned scene of four shots (outlined numeral, big line, proof), advanced by scroll; stacked on short or narrow screens and under reduced motion
- Five industries: rows whose rules draw in; the dot-matrix market map (`models.js`) with four live DBS markets and Indonesia marked as earlier work
- About: the text lights up top to bottom as it crosses the reading line
- Career: a hairline spine fills as you read, with the years as an axis and a node per role; then honours, research, areas of practice and contact
- A static vignette and fine grain give the grade. Entry reveals are short (0.5s rise and fade). One passive scroll listener (rAF) drives everything; no per-frame work off screen. Honours reduced motion and increased contrast; no horizontal overflow from 320px up. Content shows if the script never runs

## Structure

```
index.html
assets/
  css/style.css    # the whole design
  js/site.js       # quiet AI-agent graph scrubbed by scroll in the approach scene, hero points, pinned scene, spine, lit text, reveals, menu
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
