# MAT 1193 Calculus for the Biosciences: interactive textbook

By Cindy Roberts, Department of Mathematics, UTSA. © 2026 Cindy Roberts.
Built with assistance from Claude (Anthropic).

A static site (no build step). To publish on GitHub Pages:
1. Create a repository and upload everything in this folder (index.html, css/, js/) to its root.
2. Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The book appears at https://<your-username>.github.io/<repo-name>/

Editing content: each chapter lives in its own file, js/ch1.js ... js/ch8.js.
- Text uses HTML with LaTeX math between $...$ (inline) or $$...$$ (display).
- Practice problems are listed in each section's `probs` array:
  type "num" (number, optional tol), "expr" (expression, variable v),
  "anti" (antiderivative, +C optional) or "mc" (choices + index a).
- Interactive graphs are placed with <div data-widget="name"></div> (see js/widgets.js).
- "Run the code" programs (one per field in every chapter) are in js/code.js: a program template
  per chapter, plus each field's story, numbers, expected output, a "Check yourself" problem,
  and `own`, the one number each student changes to a value they pick.
  If you change a number, run the program again and update its `see` text and answer.
Math is rendered with KaTeX loaded from cdnjs; student progress is saved in their browser only.

## Images

Photos live in `img/` and are listed in `js/images.js` (alt text, caption, creator, license, source). All are public domain or CC0 from Wikimedia Commons; the in-book **Image credits** page (`#credits`) is generated from that list. To add one, drop a compressed JPEG in `img/`, add an entry to `js/images.js`, and put `${BOOK.fig("key")}` in a chapter.
