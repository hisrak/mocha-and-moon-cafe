<div align="center">

<img src="images/logo-mark.png" alt="Mocha & Moon logo" width="130">

# ☕ Mocha & Moon 🌙

**A responsive café and bakery website built with plain HTML, CSS and JavaScript (no frameworks).**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-Mobile%20First-A5856F)

[![Live on Vercel](https://img.shields.io/badge/Live%20Demo-Vercel-000000?logo=vercel&logoColor=white)](https://mocha-and-moon-cafe.vercel.app/)

[🔗 **Live Demo**](https://mocha-and-moon-cafe.vercel.app/) · [💻 **Source Code**](https://github.com/hisrak/mocha-and-moon-cafe)

</div>

---

## 📑 Contents

[About](#-about) · [Preview](#-preview) · [Features](#-features) · [Built With](#-built-with) · [Project Structure](#-project-structure) · [Run Locally](#-run-it-locally) · [Customise](#-customise-it) · [Deployment](#-deployment) · [Accessibility](#-accessibility-and-performance) · [What I Learned](#-what-i-learned) · [Author](#-author)

---

## 📖 About

Mocha & Moon is a fictional late-night café in Karachi. I built this website for **DecodeLabs, Full Stack Development, Project 1: Responsive Frontend Interface**. The goal was to master the fundamentals (semantic HTML, CSS Grid and Flexbox, and basic JavaScript) and make a layout that works well on every screen size.

## 📸 Preview

<p align="center">
  <img src="screenshots/desktop.png" alt="Desktop view of Mocha & Moon" width="72%">
  &nbsp;
  <img src="screenshots/mobile.png" alt="Mobile view of Mocha & Moon" width="20%">
</p>

## ✨ Features

- 🎬 **Intro animation:** the logo pops in, the name appears letter by letter, then the screen slides up
- ☕ **Custom coffee-cup cursor** that turns blue over clickable items (desktop only)
- 🧭 **Floating navigation** with a mobile menu, scroll progress bar and active section highlight
- 🖼️ **Hero collage**, scrolling marquee, About section and Featured tiles
- 🍰 **Menu** built from a data list, with category filter buttons and favourite hearts
- 📷 **Gallery** with captions that slide up on hover
- ⭐ **Review slider** with arrows, dots and auto-play
- 📅 **Table booking form** with validation (name, email, date)
- 🖌️ **Image editor:** an "Edit images" button lets you replace any picture from the browser (saved in that browser only)
- 🎞️ **Hover effects and scroll animations** everywhere, with a calm version for people who prefer reduced motion

## 🧰 Built With

| Part | What is used |
| --- | --- |
| Structure | Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `figure`, `footer`) |
| Layout | CSS Grid for page layouts, Flexbox for components, container queries on menu cards |
| Responsive | Mobile-first, breakpoints at 768px (tablet) and 1024px (desktop), fluid text with `clamp()` |
| Logic | Vanilla JavaScript (no libraries) |
| Fonts | Montserrat (headings) and Open Sans (body) from Google Fonts, 3 weights in total |
| Colours | Mocha Mousse `#A5856F`, Ethereal Blue `#A0D4E0`, Moonlit Grey `#F2F0EA`, plus espresso `#2B1D16` for text |

## 📁 Project Structure

```
mocha-and-moon-cafe/
├── index.html        Page structure (one commented block per section)
├── style.css         All styles (21 numbered sections)
├── script.js         All behaviour (9 numbered sections)
├── README.md         This file
├── screenshots/      Desktop and mobile screenshots
└── images/
    ├── README.txt    List of every image and its file name
    ├── hero-*.jpg, about-*.jpg, gallery-*.jpg
    ├── menu-*.jpg    One photo per menu item
    ├── *-review.jpg  Review pictures
    └── logo-mark.png, logo.png, favicon.png
```

Every code file is divided into sections with `START` and `END` comments that explain what each part does.

## 🚀 Run It Locally

```bash
git clone https://github.com/hisrak/mocha-and-moon-cafe.git
cd mocha-and-moon-cafe
```

Then open `index.html` in your browser. No install or build step is needed.

## 🎨 Customise It

- **Menu items and prices:** edit the `MENU` list at the top of `script.js`. Each item needs a photo named `images/menu-<id>.jpg`.
- **Reviews:** edit the `REVIEWS` list in `script.js` and add the picture to `images/`.
- **Photos:** replace the files in `images/` and keep the same names.
- **Colours:** change the variables at the top of `style.css` (section 1).
- **Name, address, phone, email:** search for them in `index.html`.
- **Remove the image editor:** delete the `IMAGE EDITOR` block in `index.html` and section 9 in `script.js`.

## 🌐 Deployment

The site is live on **Vercel**: [mocha-and-moon-cafe.vercel.app](https://mocha-and-moon-cafe.vercel.app/)

To deploy your own copy:

1. Push the project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), choose **Add New, Project**, and import the repository.
3. Leave the build settings empty (it is a static site) and click **Deploy**.

Every time you `git push`, Vercel updates the live site automatically.

Other free options: **GitHub Pages** (Settings, Pages, `main`, `/ (root)`) or **Netlify** (drag the folder onto [app.netlify.com/drop](https://app.netlify.com/drop)).

## ♿ Accessibility And Performance

- Skip link, visible focus outlines, labelled form fields, ARIA states on buttons and the slider
- Review pictures carry their text in the `alt` attribute
- Images have `width` and `height` set and are lazy-loaded to avoid layout shift
- Photos are compressed (about 3.4 MB for the whole site)

## 💡 What I Learned

- Writing semantic HTML and planning the page mobile-first
- Using CSS Grid, Flexbox, container queries and `clamp()` for flexible layouts
- Building interactions with plain JavaScript: filters, slider, form validation and an image editor
- How small details such as hover effects and animations make an interface feel professional
- Keeping code readable with clear section comments

## 📝 Notes

- The booking form only validates and shows a thank-you message. It does not send data anywhere yet.
- The Tea category is not in the menu because there are no tea photos yet. To bring it back, add `cat: 'tea'` items to `MENU` and a Tea button in `index.html`.
- The café name, address and contact details are made up for this project.
- Photos were provided by the author for this project.

## 👤 Author

**Hisra Khan**, Software Engineering student at Aptech Computer Education, Karachi.
Built during the DecodeLabs Full Stack Development internship (2026).

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Hisra%20Khan-0A66C2?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/hisra-khan-25355a424/)
[![GitHub](https://img.shields.io/badge/GitHub-hisrak-181717?logo=github&logoColor=white)](https://github.com/hisrak)

---

<p align="center">Made with ☕ and 🌙 in Karachi</p>
