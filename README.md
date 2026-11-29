# Mocha & Moon: Café Website

A responsive café and bakery website for a fictional café in Karachi, built with plain **HTML, CSS and JavaScript** (no frameworks).
Made for **DecodeLabs: Full Stack Development, Project 1: Responsive Frontend Interface**.

**Live demo:** _add your GitHub Pages or Netlify link here_

## Preview

_Add screenshots here after you deploy, for example `screenshots/desktop.png` and `screenshots/mobile.png`._

## Features

- **Intro animation:** the logo pops in, the name appears letter by letter, then the screen slides up
- **Custom coffee-cup cursor** (turns blue over clickable items, desktop only)
- **Floating navigation** with a mobile menu, scroll progress bar and active section highlight
- **Hero collage**, scrolling marquee, About section and Featured tiles
- **Menu** that is built from a data list, with category filter buttons and favourite hearts
- **Gallery** with captions that slide up on hover
- **Review slider** with arrows, dots and auto-play
- **Table booking form** with validation (name, email, date)
- **Image editor:** an "Edit images" button lets you replace any picture from the browser (saved in that browser only)
- **Hover effects and scroll animations** everywhere, with a calm version for people who prefer reduced motion

## Built with

| Part | What is used |
| --- | --- |
| Structure | Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `figure`, `footer`) |
| Layout | CSS Grid for page layouts, Flexbox for components, container queries on menu cards |
| Responsive | Mobile-first, breakpoints at 768px (tablet) and 1024px (desktop), fluid text with `clamp()` |
| Logic | Vanilla JavaScript (no libraries) |
| Fonts | Montserrat (headings) and Open Sans (body) from Google Fonts, 3 weights in total |
| Colours | Mocha Mousse `#A5856F`, Ethereal Blue `#A0D4E0`, Moonlit Grey `#F2F0EA`, plus espresso `#2B1D16` for text |

## Project structure

```
mocha-and-moon/
├── index.html        Page structure (one commented block per section)
├── style.css         All styles (21 numbered sections)
├── script.js         All behaviour (9 numbered sections)
├── README.md         This file
└── images/
    ├── README.txt    List of every image and its file name
    ├── hero-*.jpg, about-*.jpg, gallery-*.jpg
    ├── menu-*.jpg    One photo per menu item
    ├── *-review.jpg  Review pictures
    └── logo-mark.png, logo.png, favicon.png
```

Every file is divided into sections with `START` and `END` comments that say what each part does.

## Run it

1. Download or clone the project.
2. Open `index.html` in a browser. No install or build step is needed.

## Customise it

- **Menu items and prices:** edit the `MENU` list at the top of `script.js`. Each item needs a photo named `images/menu-<id>.jpg`.
- **Reviews:** edit the `REVIEWS` list in `script.js` and add the picture in `images/`.
- **Photos:** replace the files in `images/` and keep the same names.
- **Colours:** change the variables at the top of `style.css` (section 1).
- **Name, address, phone, email:** search for them in `index.html`.
- **Remove the image editor:** delete the `IMAGE EDITOR` block in `index.html` and section 9 in `script.js`.

## Deploy for free

- **GitHub Pages:** push the project to a GitHub repo, then go to Settings, Pages, choose the `main` branch and the root folder.
- **Netlify:** drag the whole project folder onto [app.netlify.com/drop](https://app.netlify.com/drop).

## Accessibility and performance

- Skip link, visible focus outlines, labelled form fields, ARIA states on buttons and slider
- Review pictures carry their text in the `alt` attribute
- Images have `width` and `height` set and are lazy-loaded to avoid layout shift
- Photos are compressed (about 3.4 MB for the whole site)

## Notes

- The booking form only validates and shows a thank-you message. It does not send data anywhere yet.
- The Tea category is not in the menu because there are no tea photos yet. Add `cat: 'tea'` items to `MENU` and a Tea button in `index.html` to bring it back.
- Café name, address and contact details are made up for this project.

## Author

**Hisra Khan**, Software Engineering student, Aptech Computer Education, Karachi.
Built during the DecodeLabs Full Stack Development internship (2026).
