<div align="center">

# 🧡 Vamsee — Portfolio

**I build intelligent software.**
A hand-crafted, paper-and-ink portfolio for an AI/ML & software engineering student.

[![Live site](https://img.shields.io/badge/🌐_Live-portfolio-C8603A?style=for-the-badge)](https://portfolio-jet-eight-c0m22gd6oh.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-191614?style=for-the-badge&logo=nextdotjs)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-191614?style=for-the-badge&logo=react)](https://react.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind-v4-191614?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com)
[![Deployed on Vercel](https://img.shields.io/badge/Vercel-auto_deploy-191614?style=for-the-badge&logo=vercel)](https://vercel.com)

</div>

---

## ✨ What's inside

| | Feature | What it does |
|---|---|---|
| 🎬 | **Boot loader** | "VAMSEE" rises letter by letter while a mini terminal types `boot vamsee.portfolio`. About 2 s, click to skip. |
| ⌨️ | **Typing prompt bar** | Types real requests and names the project that answers them. |
| 🃏 | **Project deck** | The hero's fanned stack of live project previews shuffles itself. Tap to shuffle. |
| 🟧 | **GitHub heatmap** | A year of contributions in the site's orange palette, refreshed once a day. |
| 🧰 | **Daily-drivers dock** | Tool icons that magnify like a macOS dock as your mouse moves along them. |
| 🖱️ | **Custom cursor** | An ink ring with an orange dot that grows over links and buttons. Mouse only. |
| 🐈 | **Pixel cat** | [oneko.js](https://github.com/adryd325/oneko.js) chases your cursor on desktop and runs to your taps on phones. |
| 📊 | **Page progress bar** | A thin orange bar that runs while the next page loads. |
| 🧾 | **Credential receipt** | Certifications printed as a receipt. Every line links to the issuer's proof. |
| 📚 | **Case studies** | Long-form write-ups: problem → plan → architecture → decisions → outcome. |
| 🧪 | **Labs** | Every other build, with search and category filters. |

> ♿ Every animation respects `prefers-reduced-motion`, and the cursor and dock effects stay out of the way on touch screens.

---

## 🎨 Design system

<details>
<summary><b>Click to see the palette, type and "sticker" rules</b></summary>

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

```
/                     → home: hero, work, about, experience, GitHub, certifications, stack, contact
/playground           → Labs: every other build, searchable and filterable
/projects/[slug]      → case studies (studyhub, multi-agent-ai)
/resume               → in-browser PDF viewer, plus download
```

---

## 🚀 Run it locally

```bash
git clone https://github.com/Vamsee295/Portfolio.git
cd Portfolio
npm install
npm run dev        # http://localhost:3000
```

| Script | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

No environment variables are needed. The GitHub heatmap reads public contribution data without a token.

---

## 🧩 Project structure

<details>
<summary><b>Click to expand the folder tree</b></summary>

```
app/
├── page.tsx                  # home page, assembled from sections
├── layout.tsx                # fonts, cursor, progress bar, pixel cat
├── globals.css               # design tokens, dot grid, sticker classes
├── data/                     # ✏️ all content lives here
│   ├── profile.ts            #   bio, experience, education, skills, socials
│   ├── projects.ts           #   featured work + Labs builds
│   ├── caseStudies.ts        #   long-form case study content
│   └── certifications.ts     #   credentials and proof links
├── Components/
│   ├── intro/                # boot loader
│   ├── hero/                 # headline, prompt bar, project deck
│   ├── projects/             # project cards and live UI previews
│   ├── github/               # heatmap (server fetch + client grid)
│   ├── case-study/           # case study sections
│   ├── skills/               # stack list + daily-drivers dock
│   └── common/               # motion helpers, cursor, progress bar, cat
├── playground/               # Labs page
├── projects/[slug]/          # case study route
└── resume/                   # resume viewer
public/
├── oneko/                    # pixel cat script, sprite and MIT license
└── resume/                   # resume PDF
```

</details>

---

## ✏️ Make it yours

Almost everything you see comes from the files in `app/data/`. Edit them and the UI updates:

- 👤 **Bio, experience, skills, socials** → `app/data/profile.ts`
- 🛠️ **Projects** → `app/data/projects.ts` (`featured: true` puts a project on the home page)
- 📖 **Case studies** → `app/data/caseStudies.ts` (a new key creates a new `/projects/<slug>` page)
- 🏅 **Certifications** → `app/data/certifications.ts`
- 🧰 **Daily-drivers tools** → the `TOOLS` list in `app/Components/skills/DailyDrivers.tsx`

<details>
<summary><b>How does the GitHub heatmap stay up to date?</b></summary>

<br>

`app/Components/github/GitHubActivity.tsx` fetches the last year of public contributions on the server with `fetch(..., { next: { revalidate: 86400 } })`, so the data is cached for a day and refreshes without a redeploy. The username comes from the GitHub link in `profile.ts`. If the data source is down, the section shows a "see it on GitHub" card instead.

</details>

---

## 🙌 Credits

- 🐈 [oneko.js](https://github.com/adryd325/oneko.js) by adryd, MIT licensed (see `public/oneko/LICENSE.txt`)
- 🧩 Tool logos from [Simple Icons](https://simpleicons.org)
- 📈 Contribution data from [github-contributions-api](https://github.com/grubersjoe/github-contributions-api)
- 🔤 Fonts via Google Fonts and `next/font`

---

<div align="center">

**Built with ☕, curiosity and a lot of `npm run dev`.**
⭐ If you like it, star the repo!

</div>
