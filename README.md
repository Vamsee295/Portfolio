<div align="center">

# 🧡 Vamsee — Portfolio

**I build intelligent software.**
The hand-crafted, paper-and-ink portfolio of an AI/ML & software engineering student.

[![Live site](https://img.shields.io/badge/🌐_Visit_the_live_site-C8603A?style=for-the-badge)](https://portfolio-jet-eight-c0m22gd6oh.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-16-191614?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-191614?style=flat-square&logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind-v4-191614?style=flat-square&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-191614?style=flat-square&logo=framer)
![Vercel](https://img.shields.io/badge/Vercel-191614?style=flat-square&logo=vercel)

<br>

<img src="docs/readme/intro.gif" alt="Boot loader: VAMSEE rises letter by letter while a mini terminal boots the portfolio" width="720">

<sub>Every fresh visit boots like a terminal: <code>boot vamsee.portfolio</code> → load models → wire agents → ship software.</sub>

</div>

---

## 🎬 Take the tour

> Click any section to open it.

<details open>
<summary><b>🃏 Hero: a headline, a typing prompt and a deck of live projects</b></summary>

<br>

<div align="center">
<img src="docs/readme/hero.gif" alt="Hero section with typing prompt bar and the project deck shuffling" width="720">
</div>

The prompt bar types real requests and names the project that answers them. The fanned deck holds live previews of each project. Tap it to shuffle.

</details>

<details>
<summary><b>🟧 GitHub heatmap: commits don't lie</b></summary>

<br>

<div align="center">
<img src="docs/readme/heatmap.gif" alt="Orange GitHub contribution heatmap with hover tooltips" width="720">
</div>

A year of contributions in the site's own burnt-orange scale, from a bright peach for quiet days to deep rust for big ones. Hover any square for the exact count and date. The data refreshes once a day, with no redeploy.

</details>

<details>
<summary><b>🧰 Daily drivers: a macOS-style dock</b></summary>

<br>

<div align="center">
<img src="docs/readme/dock.gif" alt="Tool icons magnifying like a macOS dock as the cursor moves along them" width="720">
</div>

The tools I actually use every day: Claude, Cursor, Antigravity, Jules, Notion, Figma and more. They swell under the cursor like the macOS dock, and each one says what I use it for.

</details>

<details>
<summary><b>🧾 Certifications: printed as a receipt</b></summary>

<br>

<div align="center">
<img src="docs/readme/certifications.gif" alt="Certifications listed on a printed receipt with a barcode" width="720">
</div>

Every credential is a line on the receipt, and every line links to the issuer's proof.

</details>

<details>
<summary><b>📚 Case studies: the story behind each build</b></summary>

<br>

<div align="center">
<img src="docs/readme/case-study.gif" alt="Scrolling through the StudyHub case study" width="720">
</div>

Long-form write-ups for the main projects: the problem, the plan, the architecture, the decisions and the outcome.

</details>

<details>
<summary><b>🧪 Labs: everything else I've built</b></summary>

<br>

<div align="center">
<img src="docs/readme/labs.gif" alt="Labs page with search and category filters" width="720">
</div>

Experiments, prototypes and academic projects, with live search and category filters.

</details>

<details>
<summary><b>📱 On a phone</b></summary>

<br>

<div align="center">
<img src="docs/readme/mobile.gif" alt="The portfolio scrolling on a phone-sized screen" width="300">
</div>

Trimmed and re-spaced for small screens. The pixel cat runs to wherever you tap.

</details>

---

## ✨ The little details

| | Detail | What it does |
|---|---|---|
| 🎬 | **Boot loader** | Plays on every fresh visit or refresh. About 2 s, click to skip. |
| ⭕ | **Page loader** | A small sticker spinner while moving between Home, Labs and Resume. Section links scroll instead. |
| 🖱️ | **Custom cursor** | An ink ring with an orange dot that grows over links and buttons. Mouse only. |
| 🐈 | **Pixel cat** | [oneko.js](https://github.com/adryd325/oneko.js) chases your cursor on desktop and your taps on phones. |
| ♿ | **Respects your settings** | Every animation honours `prefers-reduced-motion`; hover effects stay out of the way on touch. |

---

## 🎨 Design system

<details>
<summary><b>Palette, type and the "sticker" rules</b></summary>

<br>

| Token | Value | Used for |
|---|---|---|
| `--paper` | `#F5EFE6` | Page background, with a 13px dot grid |
| `--ink` | `#191614` | Text, borders and hard shadows |
| `--accent` | `#C8603A` | Burnt orange: highlights, buttons, heatmap |
| `--teal` / `--mint` / `--gold` | `#2F6F6A` / `#7CC9B2` / `#E3A72F` | Small supporting accents |

**Type:** Anton (headlines) · Barlow Condensed (labels and buttons) · Inter (body) · JetBrains Mono (code and meta) · Caveat (handwritten asides)

**Stickers:** `2.5px` ink border, `16px` radius and a hard `5px 6px 0` ink shadow. Buttons press down into their shadow when clicked.

</details>

---

## 🗺️ Pages

| Page | What's there |
|---|---|
| [`/`](https://portfolio-jet-eight-c0m22gd6oh.vercel.app) | Hero, work, about, experience, GitHub, certifications, stack, contact |
| [`/playground`](https://portfolio-jet-eight-c0m22gd6oh.vercel.app/playground) | Labs: every other build, searchable and filterable |
| [`/projects/studyhub`](https://portfolio-jet-eight-c0m22gd6oh.vercel.app/projects/studyhub) | StudyHub case study |
| [`/projects/multi-agent-ai`](https://portfolio-jet-eight-c0m22gd6oh.vercel.app/projects/multi-agent-ai) | Multi-agent AI case study |
| [`/resume`](https://portfolio-jet-eight-c0m22gd6oh.vercel.app/resume) | Resume viewer and download |

---

## 🙌 Credits

- 🐈 [oneko.js](https://github.com/adryd325/oneko.js) by adryd, MIT licensed (see `public/oneko/LICENSE.txt`)
- 🧩 Tool logos from [Simple Icons](https://simpleicons.org)
- 📈 Contribution data from [github-contributions-api](https://github.com/grubersjoe/github-contributions-api)
- 🔤 Fonts via Google Fonts and `next/font`

---

<div align="center">

**Built with ☕, curiosity and a lot of `npm run dev`.**

© Vamsee. All rights reserved: the design and content are mine, so please don't copy them as-is.

</div>
