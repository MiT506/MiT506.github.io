# Maykel Tohme — Portfolio Website

Open `index.html` in any browser to view the site.

## Editing (the only file you need)
All text lives in **`content.js`**. Open it in Notepad or VS Code, change the words between quotes, save, refresh the browser.

- **Add a project:** copy one `{ ... },` block inside `projects`, paste it below, edit it.
- **Add a photo/render:** drop the image into the `images/` folder and set `image: "images/your-file.jpg"`.
  With `image: ""` the card shows a technical schematic chosen by `drawing`
  (`uav`, `arm`, `rod`, `sub`, `suspension`, `airfoil`, `network`, `frame`, `quad`, `sensor`, `building`, `code`).
- **Video / gallery:** `video: "images/clip.mp4"` (plays muted, looping) and `images: ["images/a.jpg", ...]` for a thumbnail strip. Keep videos short and under ~10 MB.
- **Extra buttons:** `buttons: [["Read the report", "files/report.pdf"]]`.
- **Portrait:** replace `images/profile.jpg`.
- **Add a link to a project** (GitHub, video, report): set `link: "https://..."`.
- **Update your CV:** replace `files/Maykel_Tohme_CV.pdf` with the new PDF (same name).
- **Hide a button:** set `email`, `linkedin`, `github` or `cv` to `""`.

## Visitor statistics
1. Sign up free at https://www.goatcounter.com/signup and choose a code (e.g. `maykel`).
2. In `content.js`, set `goatcounter: "maykel"` and push.
3. See visits, countries, referrers (LinkedIn, Google…) and button clicks at https://maykel.goatcounter.com.

## Putting it online (free)
**GitHub Pages:** create a repository named `MiT506.github.io`, upload every file in this folder,
then go to Settings → Pages → Branch: `main` → Save. The site appears at https://MiT506.github.io.

**Netlify Drop:** go to https://app.netlify.com/drop and drag this whole folder onto the page.

Files: `index.html` (structure) · `styles.css` (look) · `script.js` (rendering + animated drawing) · `content.js` (your content).

**Tip:** after changing `styles.css`, `script.js` or `content.js`, bump the `?v=...` number at the bottom of `index.html` so browsers load the new version instead of a cached copy.
