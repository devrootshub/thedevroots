# 🌱 Dev Roots

DZ's digital garden — [thedevroots.com](https://thedevroots.com).

Notes start as seeds and grow over time. Every post has a growth stage:
🌱 seedling (first thoughts) · 🌿 growing (still changing) · 🌳 evergreen (fully grown).

## How it's built

- [Eleventy](https://www.11ty.dev/) turns Markdown posts into a static site.
- Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
- No frameworks, no tracking cookies. One stylesheet (`src/styles/main.css`) and one small script (`src/scripts/site.js`).

## Writing a new post

1. Copy `templates/new-post.md` into `src/blog/<year>-posts/` (e.g. `src/blog/2026-posts/my-new-post.md`).
2. Fill in the frontmatter at the top: title, date, category, stage, description, intro and permalink.
3. Write the post in Markdown below the `---`.
4. Commit and push to `main`. The site updates in a minute or two.

To change a post's stage later, just edit `stage:` and push.

## Running it locally

```bash
npm install
npm start        # preview at http://localhost:8080
npm run build    # build into _site/
```

## Folders

```
src/
  _data/site.js        site settings (title, contact form endpoint, analytics token)
  _includes/           page layouts (base.njk, post.njk)
  blog/2025-posts/     posts from 2025
  blog/2026-posts/     posts from 2026
  blog/index.njk       the garden (all posts, with filters)
  index.njk            home
  about.njk, contact.njk, 404.njk
  styles/, scripts/, images/
templates/new-post.md  starting point for new posts
```
