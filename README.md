# Robots With Nothing to Do (HRI 2027 workshop website)

Static site for the HRI 2027 workshop "Robots With Nothing to Do: A Workshop on Designing and Evaluating Non-instrumental Robots". Served by GitHub Pages at https://non-instrumental-robots.github.io/.

Styled with the Mint Nord design system.

- `index.html` (Home), `schedule.html`, `submit.html`, `participants.html`: the four pages. Each repeats the same head, nav and footer, so change those on all four.
- `css/tokens.css`, `css/mint-nord.css`: Mint Nord tokens and component styles, copied unchanged from the design system. Update them from the design system rather than editing here.
- `css/site.css`: this site's layout, using Mint Nord tokens only.
- `js/reveal.js`, `js/ambient.js`: Mint Nord scroll reveal and ambient background (both off under reduced motion).
- `js/eyes.js`: the Home robot's eyes glance toward the mouse, look away when it rests, and get dizzy if it shakes too fast (off under reduced motion and on touch screens).
- `favicon.svg`: tab icon.
- `.nojekyll`: tells GitHub Pages to serve the files as they are.

There is no build step. To preview locally, run `python3 -m http.server` in this folder and open http://localhost:8000.

Placeholders still on the page use the `tba` class (search for `class="tba"`).
