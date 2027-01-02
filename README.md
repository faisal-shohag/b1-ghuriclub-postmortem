# Web Postmortem

A practice website for beginners. Students see a simple one-page site, right-click any section and pull it apart: what is inside, which tags are used, the CSS, the lessons, an experiment and an AI prompt.

## Run it

Open `index.html` in a browser. There is nothing to install.

- Right-click a section, or press `P`: postmortem
- `Shift` + right-click (or right-click a form field): normal browser menu

## Files

- `index.html`, `rules.html`: the simple website
- `practice1-2/`: ten HTML and CSS tasks at `/practice1-2`. Students match a target picture and win kites. Tasks live in `tasks.js`, tag closing and suggestions in `suggest.js`
- `practice1-3/`: ten tasks for module 1.3. It has its own `tasks.js` and uses the script, style and snapdom of `practice1-2/`
- `practice1-4/`: ten tasks for module 1.4, built the same way. Its tasks use `views` for phone and tablet screens, scrolling, hover, focus and visited links
- After changing a practice file, raise the `?v=` number in all three practice `index.html` files. Browsers then load the new files together
- `postmortem/data.js`: all lesson text, tag descriptions and prompts
- `postmortem/edits.js`: saves what students change under "Try it" in localStorage
- `postmortem/labs.js`: the "Practice" experiments under "Try it"
- `postmortem/postmortem.js`, `postmortem.css`: the tool

After changing Tailwind classes in `index.html`, rebuild `tailwind.css` with the command at the top of `tailwind.src.css`. After changing content, run `node test.js`.

## Built with

HTML, CSS and JavaScript. No framework. The practice pages use [snapdom](https://github.com/zumerlab/snapdom) 3.12.0 (MIT, copied into `practice1-2/`) to photograph the student's page and compare it with the target.
