# Mariya Benlazrek · Portfolio

My developer portfolio, designed like a museum display of East Asian handscrolls: ink-wash mountains, woodblock-style project folios, a crimson chop seal, and plum blossoms that drift across the opening screen.

**Live site:** https://mariyabenlazrek.github.io

## Why I built it

Recruiters get one place to see my projects, my hackathon result and the experience behind them. The scroll theme is personal: I study Mandarin and love Chinese dramas. A **Quick brief** switch collapses everything into a 10-second summary for anyone short on time.

## Features

- **Static site generator:** [Eleventy](https://www.11ty.dev/). Every piece of content lives in JSON files in `src/_data/`; nothing is hard-coded in the markup.
- **Quick brief / Scroll journey** switch in the top bar (remembered between visits)
- **Washi Day / Inkstone Night** themes that follow the system setting and are remembered
- **Chapter rail:** a slim progress guide on the right edge of wide screens
- **Project folios** that unroll into view, tilt in 3D under the mouse, and open a full "scroll" (dialog) with architecture, testing and takeaways. Each project also has its own page.
- **Leave your seal:** visitors can press a crimson stamp onto a project (saved in their browser)
- **Bamboo slip draw:** a small easter egg that reveals a lesson, a fact or a reason to hire me
- Brush-stroke dividers that draw themselves, parallax ink ridges, and a light petal animation that pauses off-screen
- **Accessible:** keyboard friendly, visible focus, skip link, semantic landmarks, and every animation turns off for visitors who prefer reduced motion
- Deployed to GitHub Pages with GitHub Actions on every push to `main`

## Run it locally

```bash
npm install
npm start        # http://localhost:8080 with live reload
npm run build    # outputs the site to _site/
```

## Edit the content

| File | What it holds |
| --- | --- |
| `src/_data/site.json` | Name, program, email, GitHub, LinkedIn, résumé link |
| `src/_data/projects.json` | Projects (each gets a folio, a dialog and its own page) |
| `src/_data/hackathons.json` | Hackathon results |
| `src/_data/skills.json` | Skills, grouped by discipline |
| `src/_data/beyond.json` | Volunteering, work and interests |
| `src/_data/slips.json` | Bamboo slip messages |

## Tech

Eleventy 3 · Nunjucks · HTML · CSS · JavaScript · GitHub Actions · GitHub Pages
