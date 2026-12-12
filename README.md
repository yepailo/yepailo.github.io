# Yeldo Pailo · Interactive profile

A static, no-build personal site (HTML + CSS + JS) for GitHub Pages.

## Publish at `https://<username>.github.io`

1. Sign in to GitHub (or create a free account). Note your **username**.
2. Create a new repository named exactly **`<username>.github.io`** and set it to **Public**.
3. In the new repo, click **Add file → Upload files** and drag in `index.html`, `style.css`, `script.js` (and this README). Click **Commit changes**.
4. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
5. Wait 1–2 minutes and open `https://<username>.github.io`.

Using git instead:

```bash
git clone https://github.com/<username>/<username>.github.io
cd <username>.github.io
# copy the site files in here
git add . && git commit -m "Add profile site" && git push
```

## Editing content

- Experience entries and skills live at the top of `script.js` (`jobs` and `skills`).
- Text for About, Projects and Contact is in `index.html`.
- Colours are CSS variables at the top of `style.css`.

## Optional extras

- Add a photo: put `photo.jpg` in the repo and add `<img src="photo.jpg" alt="Yeldo Pailo">` in the hero section.
- Add a downloadable CV: upload `CV_Yeldo_Pailo.pdf` and link it with `<a class="btn" href="CV_Yeldo_Pailo.pdf">Download CV</a>`.
- Link it from your GitHub profile README and LinkedIn "Featured" section.
