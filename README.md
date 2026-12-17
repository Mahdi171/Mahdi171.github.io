# Mahdi Sedaghat — Personal Homepage

Source repository for [sedaghat.xyz](https://sedaghat.xyz), built with [Jekyll](https://jekyllrb.com/) and hosted on GitHub Pages (based on [AcademicPages](https://github.com/academicpages/academicpages.github.io) / [Minimal Mistakes](https://mademistakes.com/work/minimal-mistakes-jekyll-theme/)).

## Structure

- `_config.yml` — Site metadata, author profile, SEO/social links, and Jekyll configuration
- `_data/navigation.yml` — Top navigation links
- `_pages/` — Core pages (`about.md`, `publications.md`, `talks.html`, `year-archive.html`, `cv.md`, `404.md`)
- `_publications/` — Research publication entries
- `_talks/` — Conference talks, seminars, and workshop entries
- `_posts/` — Technical blog posts
- `files/` — Downloadable PDFs (CV, thesis, talk slides)
- `assets/css/custom.scss` & `assets/js/custom.js` — Custom theme styling (light/dark) and progressive JS enhancements

## Local Development

```bash
LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 bundle exec jekyll serve --config _config.yml,_config.dev.yml
```

To test a production build locally:

```bash
JEKYLL_ENV=production LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 bundle exec jekyll build
```
