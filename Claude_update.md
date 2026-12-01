# Updating the website by hand

The site is built by Jekyll on GitHub Pages. You edit a file, commit it to `master`, and GitHub rebuilds the site: changes are live after one or two minutes. This file is not published (it is listed under `exclude` in `_config.yml`).

## Where things live

| To change | Edit |
|---|---|
| Homepage: opening sentence, bio, News | `_pages/about.md` |
| Publications, and the "Recent publications" on the homepage | `_pages/publications.md` |
| Events | `_pages/events.md` |
| Service | `_pages/service.md` |
| CV | `_pages/cv.md` |
| Sidebar: bio, email, GitHub, Google Scholar, ORCID, photo | `_config.yml` (the `author:` block) and `images/profile.png` |
| Menu at the top | `_data/navigation.yml` |
| Colours | `_sass/_custom.scss` (top of the file) |
| Fonts | `_includes/head/custom.html` and `_sass/_variables.scss` |
| Footer | `_includes/footer.html` |
| Favicon | `images/favicon.svg`, `images/mh-16.png`, `images/mh-32.png`, `images/mh-180.png` |
| PDFs (slides, thesis, CV) | put them in `files/`, link them as `/files/name.pdf` |

## Rules shared by every page

Most pages are "timelines": a date or year in the left column, the content in the right column. They are written in Markdown inside a wrapper like this:

```markdown
<div class="list" markdown="1">

## 2026

* first entry
* second entry

## 2025

* another entry

</div>
```

- **Keep the wrapper.** Do not delete `<div class="list" markdown="1">` or `</div>`, and keep an empty line after the opening line and before the closing one. Without them the page loses its two-column layout.
- **A heading goes in the left column, the block right after it goes in the right column.** Each heading must be followed by one list (lines starting with `* `) or one paragraph, separated by an empty line.
- **One entry is one line** starting with `* `. Do not leave empty lines between entries of the same year.
- **Three widths of left column:** `list` for years, `list wide` for longer dates such as `Nov 2026 – now`, `list news` for News dates.
- **The first bold part of an entry is its title line.** `**Event name** rest of the line` puts "Event name" in black on its own line and the rest in grey below it. In publications, the first link plays that role.
- **Link colours are automatic:** links are black with a thin Klein-blue underline, turning blue on hover. Publication titles in the lists and your email address are blue without underline, and venue links in the publication lists are grey. To make another link blue (a paper named inside a sentence), add `{: .pub}` right after it: `[Paper title](https://...){: .pub}`.

## Homepage (`_pages/about.md`)

- **Opening sentence:** the line followed by `{: .intro}`. Change the text, keep `{: .intro}` on the next line.
- **Bio:** ordinary paragraphs, separated by empty lines.
- **News:** add the newest item at the top of the News block:

  ```markdown
  ### Jan 2027

  Text of the news, with [a link](https://...).
  ```

  Remove old items by deleting their heading and paragraph together.
- **Recent publications:** do not edit them here. They are copied automatically, when the page loads, from the two most recent years of the Publications page. To show one or three years instead, change `data-years="2"` in this line:

  ```html
  <div class="list" id="recent-publications-list" data-src="/publications/" data-years="2" hidden></div>
  ```

## Publications (`_pages/publications.md`)

One line per paper, title first:

```markdown
* [Title](link to paper) A. Author, **M. Haddouche**, B. Author · *[Venue 2026](link to venue)*
```

- **New paper:** add its line under the right year, newest first.
- **New year:** add `## 2027`, an empty line and the entries, just after the opening `<div class="list" markdown="1">`, above `## 2026`.
- **Preprint accepted:** move its line from the Preprints block to the year block and add ` · *[Venue](link)*` at the end.
- **No venue link:** write the venue in italics without a link, as for the thesis: `· *PhD thesis*`.
- **Equal contribution:** type the star after the name: `B. Dupuis⋆, **M. Haddouche⋆**`. Use the `⋆` character; a plain `*` would be read as Markdown.

## Events (`_pages/events.md`)

```markdown
* **Event name** Month Year · City, Country · Talk: [Title of the talk](link)
```

- Use `Poster:` instead of `Talk:` for posters, and add `(presented by a co-author)` at the end when relevant.
- The month is optional: `**ICML 2026** Seoul, South Korea · Poster: ...` works too.
- To link slides, upload the PDF to `files/` and link it as `/files/slides_name.pdf`.
- A link inside the bold part is fine: `**Team seminar, Inria Paris, [SIERRA](https://...) team**`.

## Service (`_pages/service.md`)

- **Organisation of scientific events:** same format as Events, grouped by year: `* **Role and event** City, Country`.
- **Reviewing:** one heading per venue, then one line with the years:

  ```markdown
  ### AISTATS

  2022, 2025, 2026
  ```

  To add a year, edit the line under the venue. To add a venue, add a new heading, an empty line and its line, inside the `list wide` block.

## CV (`_pages/cv.md`)

Each entry is a dated heading followed by one paragraph:

```markdown
### Nov 2026 – now

**Machine Learning Researcher** [CNRS](https://www.cnrs.fr/en), [LAMSADE](https://www.lamsade.dauphine.fr/)
```

The bold part is the role (black, on its own line); the rest is the place (grey). Work experience and Education are two separate `list wide` blocks. To offer a PDF of your CV, upload it to `files/` and add a line such as `[Download my CV (PDF)](/files/cv.pdf)` above `## Work experience`.

## Sidebar and site settings (`_config.yml`)

In the `author:` block:

- `bio`: the text under your photo. HTML is allowed; `<br>` makes a line break. Keep it between single quotes `'...'`, because it contains double quotes.
- `email`: shown in blue under the bio.
- `github`, `googlescholar`, `orcid`: the three links under the photo. Leave a value empty to hide that link.
- `avatar`: the photo, a file in `images/`. It is shown in greyscale, cropped to 4:5, whatever the original.

`description` at the top of the file is the text search engines show. A mistake in `_config.yml` (a missing quote, a bad indentation) breaks the whole build, so change it carefully.

## Menu (`_data/navigation.yml`)

Each item has a `title` (as shown, capitals included) and a `url`. Lines starting with `#` are switched off; remove the `#` signs in front of `- title: "Teaching"` and its `url` line to bring a Teaching page back.

## Colours and fonts

- **Colours:** the top of `_sass/_custom.scss` defines them twice, for light mode (`:root`) and dark mode (the `dark-colours` block): `--ink` text and links, `--link-line` the underline of links, `--mute` co-authors and secondary text, `--faint` venue links, `--link` Klein blue, `--rule` thin lines. Change a value in both blocks.
- **Dark mode** follows the visitor's system setting by default. The round button at the top right of every page switches between light and dark, and the choice is remembered in that browser. The code is in `assets/js/theme-toggle.js`, plus a one-line script in `_includes/head/custom.html` that applies the saved choice before the page draws.
- **Fonts:** Syne (headings, your name) and Spectral (text) come from Google Fonts. To change them, update the font link in `_includes/head/custom.html` and the names in `$spectral` and `$syne` in `_sass/_variables.scss`.

## Publishing a change

- **On github.com:** open the file, click the pencil icon, edit, then "Commit changes" to `master`.
- **From your computer:** `git add`, `git commit`, `git push`.

If the site does not update after a few minutes, open the **Actions** tab of the repository. A red cross means the build failed; the log names the file. It is usually a Markdown wrapper that lost its empty lines, or a quote missing in `_config.yml`.

## Previewing on your computer (optional)

The Ruby that ships with macOS is too old for the current gems. With Homebrew:

```bash
brew install ruby                  # then follow its note to put this Ruby first in your PATH
bundle install
bundle exec jekyll serve --config _config.yml,_config.dev.yml
```

Then open http://localhost:4000. The second config file matters: without it, pages load their styles from the live site and you will not see your local changes. If `jekyll serve` complains about `webrick`, run `bundle add webrick` once. Changes to `_config.yml` need a restart of `jekyll serve`; other files reload by themselves.
