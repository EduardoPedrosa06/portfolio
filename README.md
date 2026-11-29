# Portfolio — Eduardo Pedrosa

Personal portfolio built from scratch with HTML, CSS and vanilla JavaScript, with no frameworks or libraries.

**Live site:** [eduardopedrosa06.github.io/portfolio](https://eduardopedrosa06.github.io/portfolio/)

## Highlights

- **3D helix project gallery**: built with CSS 3D transforms and `requestAnimationFrame`, with drag (mouse and touch) and keyboard support. The spacing adapts automatically to the number of projects.
- **Content separated from logic**: all text (about, education, certificates, skills, projects) lives in `js/dados.js`. Adding a project or certificate doesn't require touching HTML or the rest of the code.
- **Certificate viewer**: images and PDFs open in a native `<dialog>` modal; on mobile, PDFs open in a new tab.
- **Copy-to-clipboard email** with visual feedback and a screen reader announcement.
- **Responsive layout** built with Flexbox and Grid.
- **Accessibility**: semantic HTML, visible keyboard focus, `prefers-reduced-motion` support and screen reader-only text.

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