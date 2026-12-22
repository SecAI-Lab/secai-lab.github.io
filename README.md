# SecAI Lab Website

We are an academic research group at Sungkyunkwan University.

This website is built with [Jekyll](https://jekyllrb.com/) and served by GitHub Pages
at <https://secai.skku.edu>. Pushing to `master` publishes the site: GitHub Pages
rebuilds it automatically within a few minutes.

To preview it on your computer, run `bundle install` once, then `./local_run.sh`
(`bundle exec jekyll serve`) and open <http://localhost:4000>. The preview rebuilds
when you save a file (changes to `_config.yml` need a restart).

## How a page is put together

```
_layouts/default.html            every page
 ├─ _includes/head.html           fonts, css/main.css, Bootstrap, css/pages/<page_css>.css
 ├─ _includes/header.html         logo + menu (items in _data/navigation.yml)
 ├─ the page itself               index.html, or pages/<name>.md inside _layouts/page.html
 └─ _includes/footer.html         footer, then js/main.js and js/pages/<page_js>.js
```

Most pages hold little text themselves: they loop over a list in `_data/` and render
each item with a snippet from `_includes/`. To change what is shown, edit the
`_data/` file; to change how it looks, edit the page's stylesheet in `css/pages/`.

| Page | Made from | Data | Snippets | Style / script |
| --- | --- | --- | --- | --- |
| `/` (home) | `index.html` | `news.yml`, photos in `assets/images/home/` | | `home.scss` |
| `/members/` | `pages/members.md` | `leader.yml`, `phd_students.yml`, `phd_ms_students.yml` (M.S./Ph.D.), `ms_students.yml`, `ug_students.yml`, `alumni_members.yml`, `visiting_members.yml` | `member_grid.html` | `members.scss` |
| `/publications/` | `pages/publications.md` | `publist-international.yml`, `publist-domestic.yml`, `publist-workshops.yml` | `publication_entry.html`, `publication_links.html`, `publication_venue.html` | `publications.scss` / `.js` |
| `/research/` | `pages/research.md` | (text and funding chart are in the page) | | `research.scss` |
| `/teaching/` | `pages/teaching.md` | (text is in the page) | | `teaching.scss` |
| `/seminar/` | `pages/seminar.md` | `seminar.yml` | `seminar_post.html` | `seminar.scss` / `.js` |
| `/gallery/` | `pages/gallery.md` | `gallery.yml`, photos in `assets/images/gallery/` | | `gallery.scss` / `.js` |
| `/deadlines/` | `pages/deadlines.md` | `deadlines/data/` (updated automatically) | | `deadlines/assets/` |
| `/activities/` | `pages/activities.md` (not in the menu) | (text is in the page) | | |
| course pages | `pages/classes/*.html` (standalone pages, linked from Teaching) | `*-schedule.json` next to them | | inside each file |

Site-wide styles live in `_sass/` (`_variables.scss` for colors and fonts, `_base.scss`
for plain HTML elements, `_layout.scss` for the header, page and footer) and are
compiled into `css/main.css` through `css/main.scss`. A `.scss` file must start with
two `---` lines for Jekyll to compile it.

## Where to put files

| What | Where |
| --- | --- |
| Member photos | `assets/images/members/` (alumni in `alumni/`) |
| Gallery photos | `assets/images/gallery/<year>/` (an album with several photos gets its own folder, e.g. `2026/ACDC/`) |
| Home page slideshow | `assets/images/home/` (every image in this folder is shown) |
| Publication thumbnails | `assets/images/pubs/` |
| Research page figures | `assets/images/research/` |
| Logos and cover image | `assets/images/brand/` |
| Favicons | `assets/icons/` |
| Paper PDFs | `assets/pub_papers/` |
| Conference talk slides | `assets/pub_slides/` |
| Reading seminar slides | `assets/seminar/` |

File names are case-sensitive on the live site: `photo.JPG` and `photo.jpg` are
different files, so the name written in `_data/*.yml` must match exactly.

## Common tasks

- **New member:** add the photo to `assets/images/members/`, then an entry to the right
  `*_students.yml` (copy the template at the top of `phd_students.yml`).
- **Member graduates:** move the entry to `alumni_members.yml` with `course`, `left`,
  and `affiliation` (where they are now); move the photo to `assets/images/members/alumni/`.
- **New publication:** add an entry at the top of the right `publist-*.yml` (format below).
  Add `featured: true`, an `image` and an `abstract` to show it as a card at the top.
- **News:** add an entry at the top of `news.yml`. Use `id: 0` for the first slide on
  the home page (and change the previous `0` to `1`).
- **Reading seminar talk:** put the slides in `assets/seminar/`, then add an entry to `seminar.yml`.
- **Gallery album:** put the photos in `assets/images/gallery/<year>/` (a folder such as
  `2026/ACDC/` for several photos), then add an entry at the top of `gallery.yml`.
- **Menu item:** add a `title` and `url` to `_data/navigation.yml`.
- **New page:** add `pages/<name>.md` with `layout: page`, a `title` and a `permalink`;
  for its own styles add `css/pages/<name>.scss` and `page_css: [<name>]`.

## Data file formats

Indentation matters in YAML: every entry starts with `- ` at the start of the
line, and its fields are indented by two spaces.

**`publist-international.yml`, `publist-domestic.yml`, `publist-workshops.yml`**

```yaml
- title: "Paper Title"
  authors: Gildong Hong and Hyungjoon Koo
  venue: In the 42nd Annual Computer Security Applications Conference, 2026 (ACSAC '26)
  award: Best Paper Award                  # optional
  award_url: https://...                   # optional
  paper: https://...                       # optional (our own PDFs go in assets/pub_papers/)
  arxiv: https://arxiv.org/abs/...         # optional
  code: https://github.com/...             # optional
  slides: https://secai.skku.edu/assets/pub_slides/...pdf   # optional
  web: https://...                         # optional
  featured: true                           # optional: show as a card at the top
  image: paper.png                         # card image, in assets/images/pubs/
  abstract: "Abstract shown on the card"   # one line
```

**`news.yml`**: newest first. `id` picks what the home page carousel shows: `0` = first slide (one entry only), `1` = also in the carousel, `2` = not shown (kept as a record). See the example at the top of the file.

**`*_students.yml`**: see the template at the top of `phd_students.yml`.

**`alumni_members.yml`, `visiting_members.yml`**: `name`, and `affiliation` for
where they are now.

**`leader.yml`**: `education` is a list; Markdown links are allowed.

**`seminar.yml`**: one entry per reading seminar talk. Slides go in `assets/seminar/`.
Leave `discussion` empty until the notes are written; the arrow is dimmed until then.

**`gallery.yml`**: one entry per album; `filename` is relative to `assets/images/gallery/`, e.g. `2026/ACDC/수상.jpg`.

## Page-specific styles and scripts

A page loads its own CSS/JS through front matter, so styles for one page cannot
leak into another:

```yaml
---
layout: page
page_css: [gallery]   # css/pages/gallery.scss
page_js: [gallery]    # js/pages/gallery.js
lightbox: true        # Lightbox2 image viewer
mermaid: true         # Mermaid diagrams
---
```

## Files to keep

- `CNAME`: connects the site to the `secai.skku.edu` domain.
- `google0840000e4b8e9c08.html`: Google Search Console ownership check.
- `robots.txt`: tells search engines where the sitemap is.
- `.github/workflows/`: the automatic conference deadline updates (see `deadlines/scripts/README.md`).
