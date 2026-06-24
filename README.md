# ✦ Arcane Codeworks

> A mystical, fully responsive portfolio website for a digital scribe and enchanter.

![GitHub repo size](https://img.shields.io/github/repo-size/affan675/Arcane_Codeworks)
![GitHub last commit](https://img.shields.io/github/last-commit/affan675/Arcane_Codeworks)
![GitHub license](https://img.shields.io/badge/license-MIT-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

**Live Demo:** [arcane-codeworks.vercel.app](https://arcane-codeworks.vercel.app) *(replace with actual link if deployed)*

---

## 📖 Overview

**Arcane Codeworks** is a thematic portfolio website designed to showcase web development services with a unique “ancient magic” aesthetic. It combines elegant typography, a seamless day/night theme toggle, responsive layouts, and interactive elements—all crafted to deliver a professional yet enchanting user experience.

This project was originally a design exercise, later enhanced to fix UI/UX weaknesses, improve accessibility, and achieve extreme responsiveness across all devices.

---

## ✨ Features

- **🎨 Two Themes** – Day (parchment & earth) and Night (obsidian & neon glows) with persistent storage.
- **📱 Ultra‑Responsive** – 5 breakpoints (from 1200px down to 374px) ensure a perfect look on any screen.
- **🧭 Intuitive Navigation** – Clear labels, hamburger menu on mobile, active section highlighting.
- **📜 Interactive Service Cards** – Hover effects with magical glow.
- **📧 Functional Contact Form** – Client‑side validation with real‑time error feedback and success message.
- **♿ Accessibility** – ARIA labels, focus‑visible outlines, reduced‑motion media query support.
- **⚡ Smooth Scroll & Reveal Animations** – Elements fade in as they enter the viewport (with optional `prefers-reduced-motion` fallback).
- **🖼️ High‑Quality Imagery** – Curated Unsplash photos for hero and about sections.

---

## 🛠️ Technologies Used

- **HTML5** – Semantic markup, ARIA roles, modern form elements.
- **CSS3** – Custom properties (variables) for theming, Grid & Flexbox layouts, fluid typography.
- **JavaScript (ES6)** – DOM manipulation, theme toggle, scroll observer, form validation.
- **Google Fonts** – _Merriweather_ (body) & _Cormorant Garamond_ (headings).
- **Unsplash** – For royalty‑free background and about images.

---

## 📁 File Structure

```text
Arcane_Codeworks/
├── index.html          # Main HTML document
├── style.css           # Core styles (variables, base, components)
├── responsive.css      # All media queries for responsiveness
├── script.js           # Theme toggle, navigation, form validation, scroll reveal
└── README.md           # Project documentation (you are here)
```

---

## 🚀 Getting Started

### Prerequisites

- Any modern web browser (Chrome, Firefox, Edge, Safari).
- A text editor (VS Code, Sublime, etc.) if you wish to modify the code.

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/affan675/Arcane_Codeworks.git
   ```

2. **Navigate to the project folder**
   ```bash
   cd Arcane_Codeworks
   ```

3. **Open `index.html`** in your browser – no build tools or server required.

That’s it! The site is fully self‑contained.

---

## 🖌️ Customization

- **Theme Colors** – Edit the CSS custom properties inside `style.css` under `body[data-theme="day"]` and `body[data-theme="night"]`.
- **Content** – Update text, images, and links directly in `index.html`.
- **Services** – Add or remove cards in the `.services-grid` section.
- **Contact Form** – The form currently simulates a submission; replace the `action` attribute with your server endpoint.

---

## 📱 Responsive Breakpoints

| Breakpoint | Target Devices |
|-----------:|-----------------|
| ≥1200px    | Large desktops |
| 1024–1199px| Tablets landscape |
| 768–1023px | Tablets portrait |
| 576–767px  | Mobile landscape |
| 375–575px  | Mobile portrait |
| ≤374px     | Very small phones |

All breakpoints are defined in `responsive.css` for easy adjustment.

---

## ♿ Accessibility Considerations

- Semantic HTML5 elements (`header`, `nav`, `main`, `section`, `footer`).
- ARIA labels for interactive elements (theme toggle, hamburger).
- Focus indicators for keyboard navigation.
- `prefers-reduced-motion` support disables scroll animations for users who need it.
- Sufficient color contrast (tested against WCAG AA where possible).

---

## 🤝 Contributing

Contributions are welcome! If you find a bug or have a suggestion, please open an issue or submit a pull request.

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/amazing-improvement`).
3. Commit your changes (`git commit -m 'Add some amazing feature'`).
4. Push to the branch (`git push origin feature/amazing-improvement`).
5. Open a Pull Request.

---

## 📄 License

This project is licensed under the MIT License – see the [LICENSE](LICENSE) file for details (if you include one). Otherwise, you are free to use and modify it for personal or commercial projects.

---

## 🙏 Acknowledgements

- **Fonts** – [Google Fonts](https://fonts.google.com/)
- **Images** – [Unsplash](https://unsplash.com/)
- **Inspiration** – The original design concept by Affan Adil.

---

## 👤 Author

**Affan Adil**  
- GitHub: [@affan675](https://github.com/affan675)  
- Portfolio: [affanadil.dev](https://affanadil.dev) *(replace with actual URL)*

---

> _“Crafting websites with arcane precision.”_
