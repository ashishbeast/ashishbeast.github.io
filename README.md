# ashishbeast.github.io

Personal portfolio of **Ashish Bisht, PhD**: researcher in silicon radiation sensors at Fondazione Bruno Kessler, Trento.

**Live site:** https://ashishbeast.github.io

The site is a single hand-written HTML page in a brutalist editorial style, hosted free on GitHub Pages. It has no build tools or frameworks, and nothing needs installing to edit it.

---

## What's in this folder

| File / folder | What it is |
|---|---|
| `index.html` | **The whole homepage.** Every word on the site is in this file. |
| `assets/css/portfolio.css` | The design: colours, fonts, sizes and layout. |
| `assets/js/portfolio.js` | The interactive bits: the hit-map grid in the header and the Trento clock. |
| `images/portrait-dither.png` | Halftone portrait in the header. |
| `images/weekend.jpg` | Mountain photo in the Weekend section. |
| `assets/favicon.svg` | The small icon in the browser tab. |
| `assets/curriculumVitae_BISHT.pdf` | The CV that the "CV, PDF" link downloads. |
| `_archive/` | An earlier draft, kept for reference. Not published. |
| `about.md`, `physics.md`, `mountains.md`, `_layouts/`, `_sass/`, `_site/`, `assets/css/style.scss` | Pages and files from the old blog theme. They still exist but the homepage doesn't use them. |

---

## Preview on your computer

Double-click `index.html` in your file manager and it opens in your browser. After an edit, save the file and refresh the browser (**F5**).

---

## Editing the text

1. Open `index.html` in VS Code.
2. Press **Ctrl+F** and search for a few words you want to change.
3. Edit the words, then press **Ctrl+S** to save.
4. Refresh the browser to check.

Text sits between tags, like `<p>your words here</p>`. **Change the words and leave anything inside `< >` alone.** Write `&` as `&amp;`. Other characters such as é, ², γ and → can be typed normally. If something breaks, press **Ctrl+Z** to undo.

### Finding each section

Search for these with Ctrl+F:

| Section on the site | Search for |
|---|---|
| Top menu | `TOP STRIP` |
| Name, portrait and intro sentence | `HERO` (the sentence: `I design silicon`) |
| The paragraph under it | `Every sensor starts` |
| Energy ruler (250 eV → 13 TeV) | `ENERGY RULER` |
| Projects | `WORK INDEX` |
| Skills and tools | `TOOLS` |
| Talks, reviewing, mentoring, education | `RECORD` |
| Hobbies and languages | `WEEKEND` |
| Email and links | `CONTACT` |

### Common updates

- **Add a talk:** find `<ol class="talks">`, copy one `<li>…</li>` line, paste it at the top of the list, and change the year, type, title and venue. For an Oral or Poster tag, change the word inside `<span class="tag">`.
- **Update the counts:** the big numbers (`<b>14</b>` talks & posters, `<b>3</b>` journals, `<b>4</b>` students) are typed by hand. Change them when you add something.
- **Add a project:** in the Work index, copy a whole block from `<div class="ix-row" role="row">` down to its closing `</div>`, paste it, and change the number, name, "for" line and description.
- **Replace the CV:** save the new PDF as `assets/curriculumVitae_BISHT.pdf`, replacing the old one.
- **Change the colours:** at the top of `assets/css/portfolio.css`:
  ```css
  --paper: #ECE9E1;   /* background */
  --ink:   #121212;   /* text and lines */
  --sig:   #FF4A1C;   /* the orange accent */
  ```

---

## Publishing changes

**From VS Code:**
1. Click the **Source Control** icon in the left sidebar.
2. Type a short note about what changed (e.g. `Added iWoRiD 2027 poster`).
3. Click **Commit**, then **Sync Changes**.
4. If you're working on a branch other than `main`, go to the repo on github.com and click **Compare & pull request** → **Create pull request** → **Merge pull request**.

**Or directly on github.com:** open `index.html`, click the **pencil icon**, edit, then click **Commit changes**. There's no preview this way: the change goes straight to the live site.

The site updates 1–3 minutes after the change reaches `main`. You can watch it in the repo's **Actions** tab, where a green tick means it's live. Press **Ctrl+Shift+R** on the site to skip the browser's old copy.

GitHub Pages settings (only needed once): **Settings → Pages → Deploy from a branch → `main` / `(root)`**.

---

## Things to know

- **Don't name a stylesheet `assets/css/style.css`.** The old theme's `style.scss` produces a file with that name when GitHub builds the site, and it would overwrite yours. That's why the design lives in `portfolio.css`.
- **Remove location data from new photos.** Phone photos often contain GPS coordinates. The two photos used on the homepage have had theirs removed. The original `images/author.jpg` still contains GPS data. To clean a new photo (needs ImageMagick):
  ```bash
  convert new-photo.jpg -resize 1800x -strip -quality 80 images/new-photo.jpg
  ```
- **Recreating the halftone portrait** from a new photo (adjust the `-crop` numbers to frame the face):
  ```bash
  convert photo.jpg -auto-orient -crop 1500x1900+880+860 +repage -resize 1000x \
    -channel R -separate -normalize -gamma 1.15 -sigmoidal-contrast 3,45% \
    -ordered-dither h6x6a -strip -type bilevel images/portrait-dither.png
  ```
- **Fonts** are loaded from Google Fonts: Archivo, Instrument Serif and IBM Plex Mono, all under the SIL Open Font License.
- **The hit map** in the header treats the page as a pixel detector. Moving the cursor deposits "charge", clicks are hard hits, and random cosmic-ray tracks appear while idle. It turns off automatic tracks for visitors who have "reduce motion" switched on. Its settings are at the top of `assets/js/portfolio.js`.
