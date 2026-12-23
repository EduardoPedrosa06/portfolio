# Portfolio — Eduardo Pedrosa

Personal portfolio built from scratch with HTML, CSS and vanilla JavaScript, with no frameworks or libraries.

**Live site:** [eduardopedrosa06.github.io/portfolio](https://eduardopedrosa06.github.io/portfolio/)
**Roadmap:** [Portfolio Roadmap](LINK-DO-SEU-PROJECT)

## Highlights

- **3D helix project gallery**: built with CSS 3D transforms and `requestAnimationFrame`, with drag (mouse and touch) and keyboard support. The spacing adapts automatically to the number of projects.
- **Content separated from logic**: all text (about, education, certificates, skills, projects) lives in `js/dados.js`. Adding a project or certificate doesn't require touching HTML or the rest of the code.
- **Project details panel**: each project shows its image, description, tech stack tags and a link to the code, live site or playable version.
- **Certificate viewer**: images and PDFs open in a native `<dialog>` modal; on mobile, PDFs open in a new tab.
- **Copy-to-clipboard email** with visual feedback and a screen reader announcement.
- **Responsive layout** built with Flexbox and Grid.
- **Accessibility**: semantic HTML, visible keyboard focus, `prefers-reduced-motion` support and screen reader-only text.
- **Valid HTML**: passes the W3C Markup Validation Service with no errors or warnings.
- **Lighthouse scores**: 99+ in Performance and 100 in Accessibility, Best Practices and SEO.
- **Optimized assets**: WebP images and preloaded hero photo; total page weight reduced from 547 KB to 182 KB.
- **Rich link previews**: Open Graph tags and Schema.org structured data (Person).

## Project management

This project is planned and tracked like a real product:

- **Backlog in [Issues](https://github.com/EduardoPedrosa06/portfolio/issues)**: every improvement starts as an issue with a description, a checklist and labels (`content`, `performance`, `accessibility`, `i18n`, `back-end`).
- **Kanban board**: issues move through *Todo → In Progress → Done* on the [Portfolio Roadmap](LINK-DO-SEU-PROJECT).
- **Commits linked to tasks**: commit messages reference the issue they solve (for example, `closes #1`), so each change can be traced back to its purpose.
- **Feature branches**: larger changes are developed in separate branches (such as `feat/...`) and merged into `main` when finished.

## Structure

```
index.html
css/
  style.css        # styles and color palette (CSS variables)
js/
  dados.js         # content: about, education, certificates, skills, projects
  script.js        # behavior: helix, modal, clipboard, scroll animations
assets/
  img/             # photo, logo, favicon and decorations
  certificados/    # certificate files
  projetos/        # project images
```

## Running locally

No build step or dependencies. Clone the repository and open `index.html` in a browser, or use the Live Server extension in VS Code:

```bash
git clone https://github.com/EduardoPedrosa06/portfolio.git
```

## License

The code is available under the [MIT License](LICENSE).
Personal photos, logos and certificates in `assets/` are not covered by the license and may not be reused.