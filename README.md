# SecAI Lab Website

We are an academic research group at Sungkyunkwan University.

This website is built with [Jekyll](https://jekyllrb.com/) and served by GitHub Pages
at <https://secai.skku.edu>. To preview it locally, run `./local_run.sh`
(`bundle exec jekyll serve`).

## Where things live

| What | Where |
| --- | --- |
| Page content | `index.html`, `pages/*.md` |
| Lists shown on pages (members, publications, news, seminar readings, gallery, nav menu) | `_data/*.yml` |
| Shared HTML snippets | `_includes/` |
| Site-wide styles (Sass) | `_sass/_layout.scss` (compiled through `assets/css/main.scss`) |
| Styles for one page | `assets/css/pages/<page>.css` |
| Site-wide script | `assets/js/main.js` |
| Scripts for one page | `assets/js/pages/<page>.js` |
| Member photos | `assets/images/members/` (alumni in `alumni/`) |
| Gallery photos | `assets/images/gallery/` |
| Home page slideshow | `assets/images/home/` (every image in this folder is shown) |
| Publication thumbnails | `assets/images/pubs/` |
| Research page figures | `assets/images/research/` |
| Logos and cover image | `assets/images/brand/` |
| Favicons | `assets/icons/` |
| Paper PDFs and conference talk slides | `assets/pub_slides/` |
| Reading seminar slides | `assets/seminar/` |
| Course pages | `pages/classes/` |
| Conference deadline tracker | `deadlines/` (see `deadlines/scripts/README.md`) |

Image and file names are case-sensitive on the live site: `photo.JPG` and
`photo.jpg` are different files, so the name in `_data/*.yml` must match exactly.

## Page-specific styles and scripts

A page loads its own CSS/JS through front matter, so styles for one page cannot
leak into another:

```yaml
---
layout: page
page_css: [gallery]   # assets/css/pages/gallery.css
page_js: [gallery]    # assets/js/pages/gallery.js
lightbox: true        # Lightbox2 image viewer
mermaid: true         # Mermaid diagrams
---
```
