# private/

Files in this folder are served publicly by GitHub Pages, exactly like every
other file in the repository. The vault on the home page hides them behind a
PIN and a folder password — that keeps them away from casual eyes, it does not
make them secret.

Put photos here:

    private/photos/family-01.jpg

Then list each one in `assets/js/vault.js`:

    items: [
      "private/photos/family-01.jpg",
      { src: "private/photos/family-02.jpg", caption: "Diwali 2026" }
    ]

Keep photos compressed (a 1200-pixel-wide JPEG is plenty) — GitHub Pages serves
the repository, and large files make the gallery slow on mobile.
