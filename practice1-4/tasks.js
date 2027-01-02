// The ten tasks of module 1.4. The fields are explained in ../practice1-2/tasks.js.
const MODULE = { id: '1-4', end: 'You finished module 1.4. You can use Grid, place things anywhere and make a page that fits every screen.' };
const RESET = `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
`;
// One CSS file: a part that is ready, then the part the student writes.
const css = (ready, start, done) => {
  const top = `/* This part is ready */\n${RESET}${ready}\n/* Write your rules here */\n`;
  return { start: top + start, done: top + done };
};
// The lines a student wrote for one selector, also inside @media.
const linesOf = (css, name) => [...css.matchAll(/([^{};]+)\{([^{}]*)\}/g)].filter(m => m[1].trim() === name).map(m => m[2]).join(';');
const styleOf = (d, name) => getComputedStyle(d.querySelector(name));
const columns = (d, name) => { const s = styleOf(d, name); return s.display === 'grid' ? s.gridTemplateColumns.split(' ').length : 0; };

const COMPUTER = { name: 'Computer', w: 1024, h: 768 }, TABLET = { name: 'Tablet', w: 768, h: 576 }, PHONE = { name: 'Phone', w: 375, h: 500 };

const TASKS = [
  {
    topic: '1.4-1', title: 'Five ways to size',
    say: ['Every bar has its own kind of width. Use the unit that is written on the bar.', '`%` is a part of the parent. `em` follows the text size of the bar, here 20px. `rem` follows the text size of the whole page, 16px. `auto` takes all the free space.'],
    values: [['120px', 'width of `.px`'], ['50%', 'width of `.percent`'], ['10em', 'width of `.em`'], ['10rem', 'width of `.rem`'], ['auto', 'width of `.auto`']],
    html: { ready: true, start: `<div class="bar px">px</div>
<div class="bar percent">%</div>
<div class="bar em">em</div>
<div class="bar rem">rem</div>
<div class="bar auto">auto</div>
` },
    css: css(`body {
  padding: 14px 24px;
  background-color: #14213d;
}
.bar {
  width: 64px;
  margin-bottom: 12px;
  padding-left: 12px;
  border-radius: 8px;
  font: bold 20px/42px Arial, sans-serif;
  color: #14213d;
  background-color: #ffc21a;
}
`, `.px {

}

.percent {

}

.em {

}

.rem {

}

.auto {

}
`, `.px {
  width: 120px;
}

.percent {
  width: 50%;
}

.em {
  width: 10em;
}

.rem {
  width: 10rem;
}

.auto {
  width: auto;
}
`),
    checks: [['px', 'px'], ['percent', '%'], ['em', 'em'], ['rem', 'rem'], ['auto', 'auto']].map(([name, unit]) =>
      [`\`.${name}\` uses \`${unit}\``, (d, css) => new RegExp(`width\\s*:\\s*[\\d.]*${unit}\\s*(;|$)`).test(linesOf(css, '.' + name).trim())]),
    hints: ['The property is the same in all five rules: `width`.', 'Write the number and the unit without a space: `width: 50%;`.', '`auto` has no number: `width: auto;`.']
  },
  {
    topic: '1.4-1', title: 'Space in, space out',
    say: ['`padding` is space inside the border. `margin` is space outside it.', 'The left and right margin `auto` puts a box in the middle. It needs a width first.'],
    values: [['75%', 'card width'], ['2rem auto', 'card margin'], ['1.5rem', 'card padding'], ['8px solid #ffc21a', 'card border'], ['white', 'card background'], ['2rem', '`h1` text size'], ['0.5em 1.5em', 'link padding']],
    html: { ready: true, start: `<section class="card">
  <h1>Kite class</h1>
  <p>Every Friday at four.</p>
  <a href="rules.html">Read the rules</a>
</section>
` },
    css: css(`body {
  font: 16px/24px Arial, sans-serif;
  text-align: center;
  color: #14213d;
  background-color: #1e66c9;
}
h1 {
  line-height: 48px;
}
p {
  margin-bottom: 20px;
}
a {
  display: inline-block;
  border-radius: 30px;
  font-size: 18px;
  text-decoration: none;
  color: white;
  background-color: #d11d61;
}
`, `.card {

}

h1 {

}

a {

}
`, `.card {
  width: 75%;
  margin: 2rem auto;
  padding: 1.5rem;
  border: 8px solid #ffc21a;
  background-color: white;
}

h1 {
  font-size: 2rem;
}

a {
  padding: 0.5em 1.5em;
}
`),
    checks: [
      ['The card width is in `%`', (d, css) => /width\s*:\s*[\d.]+%/.test(linesOf(css, '.card'))],
      ['`auto` puts the card in the middle', (d, css) => /margin[\w-]*\s*:[^;]*auto/.test(linesOf(css, '.card'))],
      ['The link padding is in `em`', (d, css) => /padding[^:;]*:[^;]*\dem/.test(linesOf(css, 'a'))]
    ],
    hints: ['Start with `width: 75%;` on `.card`. Then `margin: 2rem auto;` has free space to share.', 'Two values mean: first top and bottom, then left and right.', 'The link needs one line: `padding: 0.5em 1.5em;`. Its `em` is its own text size.']
  },
  {
    topic: '1.4-2', title: 'Your first grid',
    say: ['Flexbox works in one line. Grid works with columns and rows at the same time.', '`1fr` means one equal part of the free space. The pink kite box is as wide as two columns.'],
    values: [['grid', '`display` of the gallery'], ['grid-template-columns: repeat(3, 1fr)', 'three equal columns'], ['12px', '`gap` between the boxes'], ['span 2', '`grid-column` of `.wide`']],
    html: { ready: true, start: `<div class="gallery">
  <div class="wide"><img src="kite.svg" alt="Festival kite"></div>
  <div><img src="kite.svg" alt="Petkati kite"></div>
  <div><img src="kite.svg" alt="Chokhdar kite"></div>
  <div><img src="kite.svg" alt="Maladar kite"></div>
  <div><img src="kite.svg" alt="Chandtara kite"></div>
</div>
` },
    css: css(`body {
  padding: 16px;
  background-color: #cfe3f8;
}
.gallery div {
  height: 128px;
  padding-top: 14px;
  border-radius: 12px;
  text-align: center;
  background-color: white;
}
.gallery .wide {
  background-color: #f7b6ce;
}
img {
  width: 80px;
}
`, `.gallery {

}

.wide {

}
`, `.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.wide {
  grid-column: span 2;
}
`),
    checks: [
      ['The gallery uses `display: grid`', d => styleOf(d, '.gallery').display === 'grid'],
      ['It has three columns', d => columns(d, '.gallery') === 3],
      ['The columns use `fr`', (d, css) => /grid-template-columns\s*:[^;]*\dfr/.test(css)],
      ['`.wide` covers two columns', d => d.querySelector('.wide').offsetWidth > d.querySelector('.wide + div').offsetWidth * 1.8]
    ],
    hints: ['Write `display: grid;` on `.gallery`, the parent of all boxes.', '`repeat(3, 1fr)` is a short way to write `1fr 1fr 1fr`.', 'The last rule: `.wide { grid-column: span 2; }`.']
  },
  {
    topic: '1.4-3', title: 'A calendar section',
    say: ['A calendar is a grid with seven columns. 1 January 2027 is a Friday, so day 1 starts in column 6.', 'In the HTML, add the row of day names and give day 14, Shakrain, a class. When it works, copy this section into your own site.'],
    tree: `section.calendar
├─ h2
├─ div.week     7 b tags: Sun to Sat
└─ ol           31 li tags
   ├─ li.first      day 1
   └─ li.festival   day 14`,
    values: [['week', 'class of the row with day names'], ['festival', 'class of day 14'], ['repeat(7, 1fr)', 'columns of both grids'], ['4px', '`gap` of both grids'], ['6', '`grid-column` of `.first`'], ['#d11d61', 'festival background'], ['white', 'festival text colour']],
    html: { start: `<section class="calendar">
  <h2>January 2027</h2>

  <ol>
    <li class="first">1</li><li>2</li>
    <li>3</li><li>4</li><li>5</li><li>6</li><li>7</li><li>8</li><li>9</li>
    <li>10</li><li>11</li><li>12</li><li>13</li>
    <li>14</li>
    <li>15</li><li>16</li>
    <li>17</li><li>18</li><li>19</li><li>20</li><li>21</li><li>22</li><li>23</li>
    <li>24</li><li>25</li><li>26</li><li>27</li><li>28</li><li>29</li><li>30</li>
    <li>31</li>
  </ol>
</section>
`, done: `<section class="calendar">
  <h2>January 2027</h2>
  <div class="week">
    <b>Sun</b><b>Mon</b><b>Tue</b><b>Wed</b><b>Thu</b><b>Fri</b><b>Sat</b>
  </div>
  <ol>
    <li class="first">1</li><li>2</li>
    <li>3</li><li>4</li><li>5</li><li>6</li><li>7</li><li>8</li><li>9</li>
    <li>10</li><li>11</li><li>12</li><li>13</li>
    <li class="festival">14</li>
    <li>15</li><li>16</li>
    <li>17</li><li>18</li><li>19</li><li>20</li><li>21</li><li>22</li><li>23</li>
    <li>24</li><li>25</li><li>26</li><li>27</li><li>28</li><li>29</li><li>30</li>
    <li>31</li>
  </ol>
</section>
` },
    css: css(`body {
  padding: 8px 16px;
  font: 15px/30px Arial, sans-serif;
  text-align: center;
  color: #14213d;
  background-color: #cfe3f8;
}
h2 {
  font-size: 22px;
  line-height: 36px;
}
b {
  font-size: 14px;
}
ol {
  list-style: none;
}
li {
  border-radius: 6px;
  background-color: white;
}
`, `.week, ol {

}

.first {

}

.festival {

}
`, `.week, ol {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}

.first {
  grid-column: 6;
}

.festival {
  color: white;
  background-color: #d11d61;
}
`),
    checks: [
      ['Seven day names in `.week`', d => d.querySelectorAll('.week > *').length === 7 && /^sun/i.test(d.querySelector('.week').textContent.trim())],
      ['The `ol` is a grid with 7 columns and 31 days', d => columns(d, 'ol') === 7 && d.querySelectorAll('ol > li').length === 31],
      ['Day 1 is under `Fri`', d => columns(d, 'ol') === 7 && Math.abs(d.querySelector('.week').children[5].offsetLeft - d.querySelector('.first').offsetLeft) < 3],
      ['Only day 14 has the class `festival`', d => [...d.querySelectorAll('.festival')].map(x => x.textContent.trim()).join() === '14']
    ],
    hints: ['Under the `h2`: `<div class="week">`, then `<b>Sun</b>` and six more, then `</div>`.', 'Both grids need the same columns, so one rule is enough: `.week, ol { ... }`.', '`grid-column: 6;` moves day 1 to the sixth column. All other days follow it.']
  },
  {
    topic: '1.4-4', title: 'Mouse, typing, visited',
    say: ['A pseudo-class starts with a colon. It works only at the right moment.', 'Press `In use` above the target. The mouse is on the button, the cursor is in the field and the first link was opened before. In your own `Before` picture, move the mouse over the button and see it work.'],
    values: [['button:hover', 'the mouse is on the button'], ['#ffc21a', 'its background'], ['#14213d', 'its text colour'], ['input:focus', 'the cursor is in the field'], ['4px solid #ffc21a', 'its `outline`'], ['a:visited', 'the link was opened before'], ['#0b8a5a', 'its text colour']],
    views: [{ name: 'Before', w: 400, h: 300 }, { name: 'In use', w: 400, h: 300, hover: 'button', focus: 'input', visited: 'a:first-of-type' }],
    html: { ready: true, start: `<form>
  <label for="name">Your name</label>
  <input id="name" type="text">
  <button type="button">Join the club</button>
  <p>
    <a href="rules.html">Club rules</a>
    <a href="prices.html">Kite prices</a>
  </p>
</form>
` },
    css: css(`body {
  padding: 24px 40px;
  font: bold 18px/28px Arial, sans-serif;
  color: #14213d;
  background-color: #cfe3f8;
}
form {
  height: 252px;
  padding: 20px 24px;
  border-radius: 12px;
  background-color: white;
}
input, button {
  display: block;
  width: 100%;
  height: 48px;
  border-radius: 8px;
}
input {
  margin: 8px 0 20px;
  border: 2px solid #1e66c9;
  background-color: white;
}
button {
  border: none;
  font: bold 18px Arial, sans-serif;
  color: white;
  background-color: #d11d61;
}
p {
  margin-top: 20px;
}
a {
  margin-right: 24px;
  color: #1e66c9;
}
`, `
`, `button:hover {
  color: #14213d;
  background-color: #ffc21a;
}

input:focus {
  outline: 4px solid #ffc21a;
}

a:visited {
  color: #0b8a5a;
}
`),
    checks: [
      ['`:hover` changes the button', d => { const s = styleOf(d, 'button'); return s.backgroundColor === 'rgb(255, 194, 26)' && s.color === 'rgb(20, 33, 61)'; }, 1],
      ['`:focus` gives the field an `outline`', d => styleOf(d, 'input').outlineStyle === 'solid', 1],
      ['`:visited` changes only the opened link', d => styleOf(d, 'a:first-of-type').color === 'rgb(11, 138, 90)' && styleOf(d, 'a:last-of-type').color === 'rgb(30, 102, 201)', 1],
      ['Before that, the button is still pink', (d, css) => /:hover/.test(css) && styleOf(d, 'button').backgroundColor === 'rgb(209, 29, 97)']
    ],
    hints: ['Write the tag, a colon and the word, without spaces: `button:hover { ... }`.', 'For the field: `input:focus { outline: 4px solid #ffc21a; }`. An outline takes no space, so nothing moves.', '`a:visited` can change only colours. Browsers do this to keep your history private.']
  },
  {
    topic: '1.4-5', title: 'Pin it to the corner',
    say: ['`absolute` takes an item out of the normal flow and places it from the edges of its parent. The parent needs `relative`, or the item uses the whole page.', 'The cloud is under the kite. A higher `z-index` brings it to the front.'],
    values: [['relative', '`position` of `.card`'], ['absolute', '`position` of `.badge` and `.cloud`'], ['-16px', '`top` and `right` of `.badge`'], ['64px', '`bottom` of `.cloud`'], ['24px', '`left` of `.cloud`'], ['1', '`z-index` of `.cloud`']],
    html: { ready: true, start: `<div class="card">
  <b class="badge">New</b>
  <span class="cloud">Cloud</span>
  <img src="kite.svg" alt="Pink and yellow paper kite">
</div>
` },
    css: css(`body {
  padding: 36px 50px;
  font: bold 18px/56px Arial, sans-serif;
  text-align: center;
  color: #14213d;
  background-color: #14213d;
}
.card {
  height: 228px;
  border-radius: 12px;
  background-color: #7fb8f0;
}
.badge, .cloud {
  display: block;
  height: 56px;
  border-radius: 28px;
}
.badge {
  width: 72px;
  color: white;
  background-color: #d11d61;
}
.cloud {
  width: 190px;
  background-color: white;
}
img {
  position: absolute;
  top: 48px;
  left: 150px;
  width: 150px;
}
`, `.card {

}

.badge {

}

.cloud {

}
`, `.card {
  position: relative;
}

.badge {
  position: absolute;
  top: -16px;
  right: -16px;
}

.cloud {
  position: absolute;
  bottom: 64px;
  left: 24px;
  z-index: 1;
}
`),
    checks: [
      ['The card is `relative`', d => styleOf(d, '.card').position === 'relative'],
      ['The badge and the cloud are `absolute`', d => ['.badge', '.cloud'].every(x => styleOf(d, x).position === 'absolute')],
      ['The cloud has a `z-index` above 0', d => +styleOf(d, '.cloud').zIndex > 0]
    ],
    hints: ['Begin with `position: relative;` on `.card`. The card stays where it is.', 'For the badge: `position: absolute;`, then `top: -16px;` and `right: -16px;`. A minus moves it out of the card.', 'The cloud uses `bottom` and `left`. Then add `z-index: 1;`.']
  },
  {
    topic: '1.4-5', title: 'Stay while I scroll',
    say: ['Normally everything is `static` and moves away when you scroll. `sticky` moves too, but stops at the edge. `fixed` never moves.', 'Press `Scrolled` above the target to see the page after scrolling. You can also scroll in your own picture.'],
    values: [['sticky', '`position` of `header`'], ['0', '`top` of `header`'], ['fixed', '`position` of `.help`'], ['16px', '`right` and `bottom` of `.help`']],
    views: [{ name: 'Top', w: 400, h: 300, scroll: 0 }, { name: 'Scrolled', w: 400, h: 300, scroll: 170 }],
    html: { ready: true, start: `<header>Ghuri Club</header>
<main>
  <p>1. Check the wind</p>
  <p>2. Hold the kite high</p>
  <p>3. Run slowly</p>
  <p>4. Let the line go</p>
  <p>5. Keep the line tight</p>
  <p>6. Bring it down</p>
</main>
<button class="help">Help</button>
` },
    css: css(`body {
  font: 18px/56px Arial, sans-serif;
  color: #14213d;
  background-color: #cfe3f8;
}
header {
  padding: 0 24px;
  font-weight: bold;
  color: white;
  background-color: #14213d;
}
main {
  padding: 12px 24px;
}
p {
  margin-bottom: 12px;
  padding: 0 16px;
  border-radius: 8px;
  background-color: white;
}
.help {
  width: 88px;
  height: 48px;
  border: none;
  border-radius: 24px;
  font: bold 18px Arial, sans-serif;
  background-color: #ffc21a;
}
`, `header {

}

.help {

}
`, `header {
  position: sticky;
  top: 0;
}

.help {
  position: fixed;
  right: 16px;
  bottom: 16px;
}
`),
    checks: [
      ['The header is `sticky`', d => styleOf(d, 'header').position === 'sticky'],
      ['The header stops at the top edge', d => styleOf(d, 'header').top === '0px'],
      ['The help button is `fixed`', d => styleOf(d, '.help').position === 'fixed']
    ],
    hints: ['`sticky` needs to know where to stop: `position: sticky;` and `top: 0;`.', 'For the button: `position: fixed;`, then its place from the right and from the bottom.', 'Open `Scrolled`. If your header is gone, `top: 0;` is missing.']
  },
  {
    topic: '1.4-6', title: 'Your first media query',
    say: ['The page is ready for a computer. On a phone the words are too big and there is no space.', 'Rules inside `@media (max-width: 600px)` work only on screens up to 600px wide. Press `Phone` above the target to see the goal.', 'A real phone also needs one `meta` tag in the `head`. Without it, the phone shows a tiny computer page.'],
    values: [['viewport', '`name` of the `meta` tag'], ['width=device-width, initial-scale=1', '`content` of the `meta` tag'], ['@media (max-width: 600px)', 'only for phones'], ['column', '`flex-direction` of `.hero`'], ['#14213d', '`.hero` background'], ['36px', '`h1` text size'], ['20px', '`p` text size'], ['150px', '`img` width']],
    views: [COMPUTER, PHONE],
    html: { start: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">

  <title>Ghuri Club</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <section class="hero">
    <div>
      <h1>Fly with us</h1>
      <p>Free class every Friday.</p>
    </div>
    <img src="kite.svg" alt="Pink and yellow paper kite">
  </section>
</body>
</html>
`, done: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ghuri Club</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <section class="hero">
    <div>
      <h1>Fly with us</h1>
      <p>Free class every Friday.</p>
    </div>
    <img src="kite.svg" alt="Pink and yellow paper kite">
  </section>
</body>
</html>
` },
    css: css(`.hero {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 32px;
  height: 100vh;
  font-family: Arial, sans-serif;
  color: white;
  background-color: #1e66c9;
}
h1 {
  font-size: 80px;
  line-height: 1.25;
}
p {
  font-size: 40px;
  line-height: 1.5;
}
img {
  width: 360px;
}
`, `@media (max-width: 600px) {

}
`, `@media (max-width: 600px) {
  .hero {
    flex-direction: column;
    background-color: #14213d;
  }
  h1 {
    font-size: 36px;
  }
  p {
    font-size: 20px;
  }
  img {
    width: 150px;
  }
}
`),
    checks: [
      ['The `viewport` tag is in the `head`', d => /width\s*=\s*device-width/.test(d.querySelector('head meta[name="viewport"]')?.content)],
      ['There is a `@media` rule', (d, css) => /@media[^{]*\([^)]*width[^)]*\)\s*\{\s*[^\s}]/.test(css)],
      ['On a phone the hero is a column', d => styleOf(d, '.hero').flexDirection === 'column', 1],
      ['On a computer it is still a row', (d, css) => /column/.test(css) && styleOf(d, '.hero').flexDirection === 'row']
    ],
    hints: ['The `meta` tag: `<meta name="viewport" content="width=device-width, initial-scale=1">`.', 'Inside `@media { }` you write normal rules with their own braces: `.hero { flex-direction: column; }`. So the end has two braces.', 'In the same place add `h1 { font-size: 36px; }`, and the same way for `p` and `img`.']
  },
  {
    topic: '1.4-7', title: 'A shop for the phone',
    say: ['Three cards fit next to each other on a computer. On a phone they go under each other.', 'Write one `@media` rule for screens up to 600px. Do not change the computer page.'],
    values: [['@media (max-width: 600px)', 'only for phones'], ['column', '`flex-direction` of `header`'], ['1fr', '`grid-template-columns` of `.shop`'], ['12px', '`gap` and padding of `.shop`'], ['flex', '`display` of `.card`'], ['left', '`text-align` of `.card`'], ['80px', '`img` width'], ['none', '`display` of `.more`']],
    views: [{ ...COMPUTER, h: 576 }, { ...PHONE, h: 580 }],
    html: { ready: true, start: `<header>
  <h1>Kite shop</h1>
  <nav>
    <a href="kites.html">Kites</a>
    <a href="lines.html">Lines</a>
    <a href="rules.html">Rules</a>
  </nav>
</header>
<main class="shop">
  <article class="card">
    <img src="kite.svg" alt="Petkati kite">
    <div>
      <h2>Petkati</h2>
      <p>60 taka</p>
      <p class="more">Good for a first flight.</p>
    </div>
  </article>
  <article class="card">
    <img src="kite.svg" alt="Chokhdar kite">
    <div>
      <h2>Chokhdar</h2>
      <p>80 taka</p>
      <p class="more">Easy to see in the sky.</p>
    </div>
  </article>
  <article class="card">
    <img src="kite.svg" alt="Maladar kite">
    <div>
      <h2>Maladar</h2>
      <p>90 taka</p>
      <p class="more">Strong in a high wind.</p>
    </div>
  </article>
</main>
` },
    css: css(`body {
  font: 24px/36px Arial, sans-serif;
  color: #14213d;
  background-color: #cfe3f8;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 32px;
  color: white;
  background-color: #14213d;
}
h1 {
  font-size: 36px;
  line-height: 56px;
}
nav a {
  margin: 0 12px;
  color: #ffc21a;
}
.shop {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  padding: 48px 32px;
}
.card {
  align-items: center;
  gap: 24px;
  padding: 16px;
  border-radius: 16px;
  text-align: center;
  background-color: white;
}
h2 {
  font-size: 28px;
  line-height: 48px;
}
img {
  width: 200px;
}
`, `@media (max-width: 600px) {

}
`, `@media (max-width: 600px) {
  header {
    flex-direction: column;
  }
  .shop {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 12px;
  }
  .card {
    display: flex;
    text-align: left;
  }
  img {
    width: 80px;
  }
  .more {
    display: none;
  }
}
`),
    checks: [
      ['On a phone the shop has one column', d => columns(d, '.shop') === 1, 1],
      ['On a phone the menu is under the name', d => styleOf(d, 'header').flexDirection === 'column', 1],
      ['On a phone `.more` is hidden', d => styleOf(d, '.more').display === 'none', 1],
      ['On a computer there are still three columns', (d, css) => /@media[^{]*\{\s*[^\s}]/.test(css) && columns(d, '.shop') === 3 && styleOf(d, '.more').display !== 'none']
    ],
    hints: ['Write all five rules inside `@media (max-width: 600px) { ... }`.', '`.shop { grid-template-columns: 1fr; gap: 12px; padding: 12px; }` makes one wide column.', '`.card { display: flex; text-align: left; }` puts the picture next to the words. `.more { display: none; }` hides the long text.']
  },
  {
    topic: '1.4-8', title: 'Three screens, one page',
    say: ['This is the last task, and it uses the whole module: units, grid, position and two media queries.', 'Four cards in a row on a computer, two on a tablet, one on a phone. Write the phone rule last, because it must win over the tablet rule.'],
    values: [['repeat(4, 1fr)', 'columns on a computer'], ['1.5rem', '`gap` of `.shop`'], ['relative', '`position` of `.card`'], ['absolute', '`position` of `.badge`'], ['1rem', '`top` and `right` of `.badge`'], ['@media (max-width: 900px)', 'tablet'], ['repeat(2, 1fr)', 'columns on a tablet'], ['@media (max-width: 600px)', 'phone'], ['1fr', 'column on a phone'], ['none', '`display` of `img` on a phone']],
    views: [{ ...COMPUTER, h: 576 }, { ...TABLET, h: 720 }, PHONE],
    html: { ready: true, start: `<h1>Shakrain kites</h1>
<main class="shop">
  <article class="card">
    <b class="badge">New</b>
    <img src="kite.svg" alt="Petkati kite">
    <h2>Petkati</h2>
  </article>
  <article class="card">
    <img src="kite.svg" alt="Chokhdar kite">
    <h2>Chokhdar</h2>
  </article>
  <article class="card">
    <img src="kite.svg" alt="Maladar kite">
    <h2>Maladar</h2>
  </article>
  <article class="card">
    <img src="kite.svg" alt="Chandtara kite">
    <h2>Chandtara</h2>
  </article>
</main>
` },
    css: css(`body {
  padding: 24px;
  font: 24px/40px Arial, sans-serif;
  color: #14213d;
  background-color: #1e66c9;
}
h1 {
  margin-bottom: 24px;
  font-size: 40px;
  line-height: 56px;
  text-align: center;
  color: white;
}
h2 {
  font-size: 28px;
}
img {
  width: 160px;
}
.card {
  padding: 16px;
  border-radius: 16px;
  text-align: center;
  background-color: white;
}
.badge {
  width: 80px;
  border-radius: 20px;
  text-align: center;
  color: white;
  background-color: #d11d61;
}
`, `.shop {

}

.card {

}

.badge {

}

@media (max-width: 900px) {

}

@media (max-width: 600px) {

}
`, `.shop {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.card {
  position: relative;
}

.badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
}

@media (max-width: 900px) {
  .shop {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .shop {
    grid-template-columns: 1fr;
  }
  img {
    display: none;
  }
}
`),
    checks: [
      ['Computer: four columns', d => columns(d, '.shop') === 4],
      ['Tablet: two columns', d => columns(d, '.shop') === 2, 1],
      ['Phone: one column', d => columns(d, '.shop') === 1, 2],
      ['The badge is in the corner of its card', d => styleOf(d, '.card').position === 'relative' && styleOf(d, '.badge').position === 'absolute']
    ],
    hints: ['First finish the computer: `.shop` is a grid, `.card` is `relative` and `.badge` is `absolute`.', 'Tablet: `.shop { grid-template-columns: repeat(2, 1fr); }` inside the 900px rule.', 'Phone: one column, and `img { display: none; }`. Both go inside the 600px rule at the end.']
  }
];
