# downloads/

Put your APK files here. Example:

    downloads/focus-timer-1.0.0.apk

Then point the app entry in `assets/js/apps.js` at it:

    apk: "downloads/focus-timer-1.0.0.apk"

Rules that matter on GitHub Pages:

- One file must stay under 100 MB (GitHub's hard per-file limit).
- The whole site should stay under 1 GB.
- Keep the version in the filename so old builds stay downloadable.
- The site checks the file with a HEAD request before showing the download
  button, so a missing file never becomes a dead link.
