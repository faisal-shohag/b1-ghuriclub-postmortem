# Web Postmortem

A practice website for beginners. Students see a simple one-page site, right-click any section and pull it apart: what is inside, which tags are used, the CSS, the lessons, an experiment and an AI prompt.

## Run it

Open `index.html` in a browser. There is nothing to install.

- Right-click a section, or press `P`: postmortem
- `Shift` + right-click (or right-click a form field): normal browser menu

## Files

- `index.html`, `rules.html`: the simple website
- `postmortem/data.js`: all lesson text, tag descriptions and prompts
- `postmortem/edits.js`: saves what students change under "Try it" in localStorage
- `postmortem/labs.js`: the "Practice" experiments under "Try it"
- `postmortem/postmortem.js`, `postmortem.css`: the tool

After changing Tailwind classes in `index.html`, rebuild `tailwind.css` with the command at the top of `tailwind.src.css`. After changing content, run `node test.js`.

## Built with

HTML, CSS and JavaScript. No framework and no libraries.
