<<<<<<< HEAD
# Law Che P. Gotgot | JSON-Driven Personal Portfolio

**Author:** Law Che P. Gotgot, 3rd Year BSIT, Caraga State University - Main Campus
**Course requirement:** IT 110 Final Project

## Description

A personal portfolio website with a fixed left sidebar. All content (personal info, about, skills, projects, education, contact, social links, footer) is stored in `data/portfolio.json`. JavaScript fetches the file and builds the page with DOM methods, so adding a project, skill, education record or social link only means editing the JSON.

## Technologies

- HTML5 (semantic elements: `header`, `nav`, `main`, `section`, `article`, `figure`, `footer`)
- CSS3 (Flexbox, Grid, CSS variables, media queries)
- Vanilla JavaScript (`fetch()`, `response.json()`, DOM manipulation)
- Static JSON
- GitHub Pages for hosting

No frameworks or libraries are used. The only external resource is the Google Fonts stylesheet (Plus Jakarta Sans and Dancing Script).

## Features

- Loads and renders all content from `data/portfolio.json`
- Loading message while data is fetched, and a visible error message with a retry button if it fails
- Fixed sidebar navigation that becomes a slide-in menu on small screens
- Light/dark mode toggle (remembers the choice with localStorage)
- Active navigation link that follows the section being viewed
- Project filter built automatically from the project categories in the JSON
- Back-to-top button
- Keyboard-friendly: skip link, visible focus styles, real buttons and links

## Project structure

```
Gotgot_LawChe_Section/
├── index.html
├── README.md
├── data/portfolio.json
├── css/style.css
├── js/script.js
└── images/
    ├── profile.jpg
    ├── project1.jpg   (PreOrderAni)
    ├── project2.jpg   (Student Hub - placeholder, replace with a real screenshot)
    └── project3.jpg   (ColorCountCV)
```

## Run it locally

`fetch()` does not work on `file://` pages, so do not double-click `index.html`. Use a local server instead:

- VS Code: install **Live Server**, right-click `index.html`, choose **Open with Live Server**
- or in a terminal inside the folder: `python -m http.server 8000`, then open `http://localhost:8000`

## Edit the content

Open `data/portfolio.json` and change the values. To add a project, copy one object in the `projects` array and edit it (`title`, `description`, `image`, `technologies`, `link`, and optionally `category`, `status`, `imageAlt`, `github`). Refresh the page and it appears with no change to the HTML or JavaScript.

## Links

- Repository: https://github.com/lawwwwwwpcy/gotgot-lawche-portfolio *(update if your repository name is different)*
- Live site: https://lawwwwwwpcy.github.io/gotgot-lawche-portfolio/ *(update after GitHub Pages is live)*

## Screenshots

Add your desktop and mobile screenshots from the deployed site here:

- `screenshots/desktop.png`
- `screenshots/mobile.png`

## Notes

PreOrderAni, Student Hub and ColorCountCV are class projects and prototypes, not production sites.
=======
# GOTGOT_LAW_fvgw1
>>>>>>> b51599c6354a2fa96516d2fbcf47f79db3bd7622
