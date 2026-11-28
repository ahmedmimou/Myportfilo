# Ahmed Abdel Moumen | Portfolio

Personal portfolio website of Ahmed Abdel Moumen Zalene, graphic designer and software engineering student based in Boumerdès, Algeria.

Built with plain **HTML, CSS and JavaScript**. No frameworks, no build step, no dependencies.

## Sections

- **Hero**: introduction, freelance availability and quick links
- **About**: short bio, stats and a CV download button
- **Skills**: skill bars and soft skills
- **Projects**: Python and security projects (File Integrity Manager, File Organizer)
- **Design**: filterable gallery of graphic design work with a full-size viewer, linked to [Behance](https://www.behance.net/ahmed_abdel_moumen)
- **Interests**: cybersecurity, game development, visual design, open source
- **Contact**: email (copy button), Behance, GitHub and LinkedIn

## Project structure

```
portfolio/
├── index.html        Page content
├── style.css         Styles and color tokens
├── script.js         Menu, animations, gallery filters, lightbox
├── images/           Design work shown in the gallery
└── cv/               CV file (PDF)
```

## Run locally

Open `index.html` in any browser. That is all.

For a local server (optional):

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customize

### Personal details
Edit `index.html`:
- Email: search for `your.email@example.com` (2 places in the contact section)
- GitHub and LinkedIn: update the `href` links in the contact section
- Project links: replace `href="#"` in the Projects section with your GitHub URLs

### Skills
Each skill has a `data-level` value (0 to 100) and a matching percentage label. Change both.

### CV
Save your CV as `cv/Ahmed_Abdel_Moumen_CV.pdf`. The **Download CV** button in the About section points to that file.

### Design gallery
1. Save an image in `images/`.
2. Copy a `<figure class="work">` block in the Design section.
3. Update the `src`, title and caption.
4. Set `data-cat` to one of `logo`, `poster`, `cover`, `brand` or `social`.

To add a new filter, add a `<button class="filter" data-filter="name">` and use the same name in `data-cat`.

If an image is missing, the card shows a gradient placeholder instead of a broken picture.

### Colors and fonts
All colors are CSS variables at the top of `style.css`. Changing `--green` recolors the whole site. Fonts (Plus Jakarta Sans and JetBrains Mono) load from Google Fonts.

## Deploy for free with GitHub Pages

1. Create a GitHub repository and upload all files, keeping the folder structure.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Your site will be live at `https://<username>.github.io/<repository>/` after a minute or two.

## Features

- Responsive layout for phone, tablet and desktop
- Mobile menu and active section highlighting
- Scroll animations, animated skill bars and counters (disabled for users who prefer reduced motion)
- Filterable design gallery with full-size viewer (Esc to close)
- Copy-to-clipboard email button

## Contact

- Behance: https://www.behance.net/ahmed_abdel_moumen
- Email: add yours in `index.html`

---

© 2026 Ahmed Abdel Moumen Zalene