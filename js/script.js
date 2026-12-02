/* ==========================================================
   Portfolio script
   Flow: fetch data/portfolio.json -> check response -> parse
         -> render sections into the page with DOM methods.
   Interactions: theme toggle, mobile menu, active nav link,
                 project filter, back to top.
   ========================================================== */

(() => {
  'use strict';

  const DATA_URL = 'data/portfolio.json'; // relative path so it works on GitHub Pages
  const THEME_KEY = 'portfolio-theme';

  /* ---------- Icons (inline SVG paths) ---------- */

  const ICONS = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    code: '<path d="M8 7l-5 5 5 5"/><path d="M16 7l5 5-5 5"/>',
    folder: '<path d="M3 6a2 2 0 012-2h4l2 2h8a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    link: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/>',
    arrowUp: '<path d="M12 19V5M5 12l7-7 7 7"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>'
  };

  function icon(name) {
    const span = document.createElement('span');
    span.className = 'icon';
    span.setAttribute('aria-hidden', 'true');
    span.innerHTML = `<svg viewBox="0 0 24 24" focusable="false">${ICONS[name] || ICONS.link}</svg>`;
    return span;
  }

  /* ---------- Small DOM helpers ---------- */

  const $ = (id) => document.getElementById(id);

  // el('a', { class: 'btn', href: '#x' }, child1, child2)
  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (value === undefined || value === null || value === false) continue;
      if (key === 'class') node.className = value;
      else if (key === 'text') node.textContent = value;
      else node.setAttribute(key, value === true ? '' : value);
    }
    for (const child of children.flat()) {
      if (child === undefined || child === null || child === false) continue;
      node.append(child instanceof Node ? child : document.createTextNode(child));
    }
    return node;
  }

  function chipList(items, className) {
    return items.map((item) => el('li', {}, item));
  }

  /* ---------- Theme (light / dark) ---------- */

  function getSavedTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (e) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      /* storage can be blocked; the theme still works for this visit */
    }
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const button = $('theme-toggle');
    const goingTo = theme === 'dark' ? 'light' : 'dark';
    button.replaceChildren(
      icon(theme === 'dark' ? 'sun' : 'moon'),
      el('span', {}, goingTo === 'light' ? 'Light mode' : 'Dark mode')
    );
    button.setAttribute('aria-label', `Switch to ${goingTo} mode`);
  }

  function initTheme() {
    const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    applyTheme(getSavedTheme() || preferred);
    $('theme-toggle').addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      saveTheme(next);
    });
  }

  /* ---------- Mobile menu (drawer) ---------- */

  function initMenu() {
    const sidebar = $('sidebar');
    const overlay = $('overlay');
    const button = $('menu-btn');

    const setOpen = (open) => {
      sidebar.classList.toggle('open', open);
      overlay.classList.toggle('show', open);
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      button.replaceChildren(icon(open ? 'close' : 'menu'));
    };

    setOpen(false);
    button.addEventListener('click', () => setOpen(!sidebar.classList.contains('open')));
    overlay.addEventListener('click', () => setOpen(false));
    sidebar.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && sidebar.classList.contains('open')) {
        setOpen(false);
        button.focus();
      }
    });
    window.matchMedia('(min-width: 901px)').addEventListener('change', (e) => {
      if (e.matches) setOpen(false);
    });
  }

  /* ---------- Back to top ---------- */

  function initBackToTop() {
    $('back-to-top').addEventListener('click', () => {
      window.scrollTo({ top: 0 });
    });
  }

  /* ---------- Active navigation link ---------- */

  function initActiveNav(sectionIds) {
    const links = new Map();
    document.querySelectorAll('#nav-list a').forEach((a) => links.set(a.dataset.target, a));

    const setActive = (id) => {
      links.forEach((a, key) => {
        const active = key === id;
        a.classList.toggle('active', active);
        if (active) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    };

    links.forEach((a, id) => {
      a.addEventListener('click', () => setActive(id));
    });

    setActive(sectionIds[0]);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    sectionIds.forEach((id) => {
      const section = $(id);
      if (section) observer.observe(section);
    });

    const setLastSectionAtPageEnd = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1) {
        setActive(sectionIds[sectionIds.length - 1]);
      }
    };
    window.addEventListener('scroll', setLastSectionAtPageEnd, { passive: true });
    setLastSectionAtPageEnd();
  }

  /* ---------- Render: sidebar, hero, about ... ---------- */

  function renderSite(data) {
    const { site } = data;

    document.title = site.title;
    document.querySelectorAll('[data-logo]').forEach((a) => (a.textContent = site.logoText));

    const list = $('nav-list');
    list.replaceChildren(
      ...site.navigation.map((item) =>
        el('li', {},
          el('a', { href: `#${item.id}`, 'data-target': item.id }, icon(item.icon), el('span', {}, item.label))
        )
      )
    );

    document.querySelectorAll('[id$="-title"]').forEach((heading) => {
      const key = heading.id.replace('-title', '');
      if (site.sectionTitles[key]) heading.textContent = site.sectionTitles[key];
    });
  }

  function renderHero(info) {
    $('hero-heading').replaceChildren(
      document.createTextNode("Hi, I'm "),
      el('span', { class: 'hero-name' }, info.fullName)
    );
    $('hero-role').textContent = info.subtitle;
    $('hero-intro').textContent = info.intro;

    const image = $('hero-image');
    image.src = info.image.src;
    image.alt = info.image.alt;

    $('hero-buttons').replaceChildren(
      ...info.buttons.map((b) =>
        el('a', { class: `btn btn-${b.style === 'primary' ? 'primary' : 'secondary'}`, href: `#${b.target}` }, b.label)
      )
    );
  }

  function renderAbout(about, info) {
    const image = $('about-image');
    image.src = info.image.src;
    image.alt = info.image.alt;

    $('about-paragraphs').replaceChildren(...about.paragraphs.map((text) => el('p', {}, text)));
    $('about-interests').replaceChildren(...chipList(about.interests));
    $('about-goals').replaceChildren(...about.goals.map((goal) => el('li', {}, goal)));
    $('about-statement').textContent = about.statement;
    $('about-facts').replaceChildren(
      ...about.facts.map((fact) => el('div', {}, el('dt', {}, fact.label), el('dd', {}, fact.value)))
    );
  }

  function renderSkills(skills) {
    $('skills-list').replaceChildren(
      ...skills.map((group) =>
        el('article', { class: 'skill-card' },
          el('h3', {}, group.category),
          el('ul', { class: 'chips' }, ...chipList(group.items))
        )
      )
    );
  }

  function renderProjects(projects) {
    const filters = $('project-filters');
    const grid = $('projects-list');

    const cards = projects.map((project) => {
      const projectUrl = project.github || project.link;
      const links = projectUrl
        ? [el('a', {
            class: 'btn btn-secondary btn-icon',
            href: projectUrl,
            target: '_blank',
            rel: 'noopener noreferrer',
            'aria-label': `${project.title} on GitHub`
          }, icon('github'))]
        : [];

      return el('article', { class: 'project-card', 'data-category': project.category },
        el('img', {
          src: project.image,
          alt: project.imageAlt || `${project.title} screenshot`,
          width: 877,
          height: 543,
          loading: 'lazy'
        }),
        el('div', { class: 'project-body' },
          el('h3', {}, project.title),
          project.status && el('p', { class: 'project-status' }, project.status),
          el('p', { class: 'project-desc' }, project.description),
          el('ul', { class: 'chips', 'aria-label': 'Technologies used' }, ...chipList(project.technologies)),
          el('div', { class: 'project-links' }, ...links)
        )
      );
    });

    grid.replaceChildren(...cards);

    const categories = ['All', ...new Set(projects.map((p) => p.category).filter(Boolean))];
    const buttons = categories.map((name, index) =>
      el('button', { class: 'filter-btn', type: 'button', 'aria-pressed': String(index === 0) }, name)
    );
    filters.replaceChildren(...buttons);

    filters.addEventListener('click', (event) => {
      const button = event.target.closest('.filter-btn');
      if (!button) return;
      const selected = button.textContent;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      cards.forEach((card) => {
        card.hidden = !(selected === 'All' || card.dataset.category === selected);
      });
    });
  }

  function renderEducation(records) {
    $('education-list').replaceChildren(
      ...records.map((record) =>
        el('li', {},
          el('article', { class: 'edu-card' },
            record.logo
              ? el('img', { class: 'edu-logo', src: record.logo, alt: `${record.institution} logo`, width: 72, height: 72 })
              : null,
            el('div', { class: 'edu-details' },
              el('h3', {}, record.institution),
              el('p', { class: 'edu-program' }, record.program),
              el('p', { class: 'edu-meta' }, [record.year, record.period].filter(Boolean).join(', ')),
              record.description ? el('p', { class: 'edu-desc' }, record.description) : null
            )
          )
        )
      )
    );
  }

  function renderContact(contact, socialLinks) {
    $('contact-intro').textContent = contact.intro;

    const entries = [
      { name: 'Email', icon: 'mail', url: `mailto:${contact.email}`, display: contact.email },
      ...socialLinks
    ];

    $('contact-list').replaceChildren(
      ...entries.map((entry) => {
        const external = !entry.url.startsWith('mailto:');
        return el('li', {},
          el('a', {
            href: entry.url,
            target: external ? '_blank' : false,
            rel: external ? 'noopener noreferrer' : false
          },
            icon(entry.icon),
            el('div', {}, el('strong', {}, entry.name), el('span', { class: 'value' }, entry.display))
          )
        );
      })
    );
  }

  function renderFooter(footer) {
    $('footer-text').textContent = footer.text;
    $('back-to-top').replaceChildren(icon('arrowUp'));
    $('back-to-top').setAttribute('aria-label', footer.backToTop);
  }

  function renderAll(data) {
    renderSite(data);
    renderHero(data.personalInfo);
    renderAbout(data.about, data.personalInfo);
    renderSkills(data.skills);
    renderProjects(data.projects);
    renderEducation(data.education);
    renderContact(data.contact, data.socialLinks);
    renderFooter(data.footer);
  }

  /* ---------- Load data (fetch -> check -> parse) ---------- */

  async function loadPortfolio() {
    const loader = $('loader');
    const error = $('error');
    const content = $('content');

    loader.hidden = false;
    error.hidden = true;
    content.hidden = true;

    try {
      const response = await fetch(DATA_URL);
      if (!response.ok) {
        throw new Error(`The server answered ${response.status} ${response.statusText} for ${DATA_URL}.`);
      }
      const data = await response.json();

      renderAll(data);
      loader.hidden = true;
      content.hidden = false;
      initActiveNav(data.site.navigation.map((item) => item.id));
    } catch (err) {
      console.error('Could not load portfolio data:', err);
      loader.hidden = true;
      $('error-detail').textContent =
        `${err.message} Check that data/portfolio.json exists and is valid JSON. ` +
        'If you opened index.html by double-clicking it, run it through a local server ' +
        '(for example VS Code Live Server) because browsers block fetch() on file:// pages.';
      error.hidden = false;
    }
  }

  /* ---------- Start ---------- */

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMenu();
    initBackToTop();
    $('retry').addEventListener('click', loadPortfolio);
    loadPortfolio();
  });
})();
