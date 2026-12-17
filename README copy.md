# Arien — Portfolio

Portfolio built with React, React Router and Vite. Published with GitHub Pages.

## Folder guide

```
src/
  main.jsx            starts the app
  App.jsx             the list of pages (routes)
  styles.css          colours, fonts, layout, motion
  lib.js              helper for image paths
  context/
    SettingsContext.jsx   dark mode, motion, contrast, text size (saved in the browser)
  components/         pieces reused on several pages
    Layout, Nav, Footer, AccessibilityMenu, ProjectCard, MoreLink, Reveal, Doodle
  pages/
    Home, About, Projects, ProjectDetail
  data/
    projects.js       all of your projects
    about.js          experience, tool logos, skills, social links
public/images/        photos, logos and the doodle
.github/workflows/    builds and publishes the site automatically
```

## Common edits

- **Add or edit a project:** open `src/data/projects.js` and add or change one line. Its page is created automatically.
- **Change experience, skills, logos or social links:** `src/data/about.js`.
- **Change the home page wording:** `src/pages/Home.jsx`.
- **Add an image:** put it in `public/images/` and use `img('file-name.png')`.

## Run it on your computer (optional)

```
npm install
npm run dev
```

## Publishing

Every time you commit to `main`, GitHub builds the site and publishes it.
In the repository: Settings, Pages, Source: **GitHub Actions** (one-time setting).
