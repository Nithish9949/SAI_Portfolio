# Mangali Sai Nithish — Cricket-Themed Developer Portfolio

A cinematic, responsive developer portfolio for Mangali Sai Nithish, a final-year Information Technology student and aspiring software developer. It combines a cricket-inspired match experience with a modern project showcase, resume download, certifications, skills, contact form, and selectable IPL team themes.

Built with **React + Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

![Portfolio Preview](public/images/profile.jpg)

## Features

- Cinematic two-stage opening experience
- Cricket player card and match-broadcast inspired hero
- Classic Emerald, SRH, RCB, CSK, MI, and GT themes
- Theme preference saved in local browser storage
- VideoRAG multimodal AI project and architecture breakdown
- Skills, education, certifications, and career highlights
- Resume download and direct email, phone, LinkedIn, and GitHub actions
- Responsive desktop and mobile presentation
- Automated GitHub Pages deployment

## Quick Start

```bash
npm install
npm run dev
```

## Customize Your Details

1. **Add Your Profile Photo**: Drop your portrait photo at `public/images/profile.png`. The Player Card automatically displays it (and falls back cleanly to your `SN` monogram until added).
2. **Edit All Personal Data**: Open `src/data/portfolioData.js` to update your bio, skills, projects, GitHub/Live Demo links, internships, or achievements. Empty optional sections (such as `experience`) automatically stay hidden until you add items.
3. **Resume Download**: Your attached PDF is already included at `public/resume/Sai_Nithish_Resume.pdf`. Replace it anytime to update the download button.

## Theme Selection

Use the palette icon on the opening screen or the compact theme button in the navbar. The portfolio includes Classic Emerald, SRH, RCB, CSK, MI, and GT themes. Your selection is saved in browser storage.

## Publish with GitHub Pages

Create a repository, then run:

```bash
git init
git add .
git commit -m "Create portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**. Every push to `main` will build and publish the portfolio automatically.
