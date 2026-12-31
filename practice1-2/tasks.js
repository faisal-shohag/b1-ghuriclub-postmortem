// The ten tasks. `start` is what the student gets, `done` makes the target image.
// ready: true means that file is finished and cannot be edited.
// Checks look at the student's page (d) and their CSS without comments (css).
const MODULE = { id: '1-2', end: 'You finished module 1.2. You can build a page with HTML and style it with CSS.' };
const RESET = `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
`;

const TASKS = [
  {
    topic: '1.2-1 and 1.2-5', about: 'First page and the DOM tree', title: 'Build the page tree',
    say: ['The browser reads your HTML as a tree. Build this tree and the page will match the picture.', 'The CSS is ready. Write only HTML.'],
    tree: `body
├─ header
│  └─ h1   Ghuri Club
└─ main
   ├─ p    We fly paper kites.
   └─ p    Come to our rooftop.`,
    values: [['Ghuri Club', 'title of the browser tab']],
    html: {
      start: `<!DOCTYPE html>
<html lang="en">
<head>
  <title></title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

</body>
</html>
`,
      done: `<!DOCTYPE html>
<html lang="en">
<head>
  <title>Ghuri Club</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Ghuri Club</h1>
  </header>
  <main>
    <p>We fly paper kites.</p>
    <p>Come to our rooftop.</p>
  </main>
</body>
</html>
`
    },
    css: { ready: true, start: `body {
  margin: 0;
  font-family: Arial, sans-serif;
  color: white;
  background-color: #1e66c9;
}
header {
  padding: 32px;
  background-color: #14213d;
}
h1 {
  margin: 0;
  font-size: 36px;
}
main {
  padding: 32px;
  font-size: 22px;
}
p {
  margin: 0 0 16px;
}
` },
    checks: [
      ['`title` has a name in it', d => d.title.trim()],
      ['`h1` is inside `header`', d => d.querySelector('body > header > h1')],
      ['Two `p` tags are inside `main`', d => d.querySelectorAll('body > main > p').length === 2]
    ],
    hints: ['Everything people see goes between `<body>` and `</body>`.', 'A tag inside another tag is its child: `<header> <h1>Ghuri Club</h1> </header>`.', 'After `</header>`, open `<main>`. Put both paragraphs in it, then write `</main>`.']
  },
  {
    topic: '1.2-2', about: 'HTML text', title: 'Write the notice',
    say: ['Copy the words from the picture. Choose the right tag for each part.', 'Look for text that is bold, slanted or highlighted.'],
    values: [['Kite day', 'main heading'], ['Before you fly', 'second heading']],
    html: { start: '', done: `<h1>Kite day</h1>
<h2>Before you fly</h2>
<p>Meet us on the <strong>rooftop</strong> at <mark>3 pm</mark>.</p>
<p>Bring <em>water</em> and a hat.<br>
Wear shoes that do not slip.</p>
` },
    css: { ready: true, start: `body {
  margin: 0;
  padding: 32px;
  font-family: Arial, sans-serif;
  font-size: 20px;
  line-height: 1.5;
  color: #14213d;
  background-color: #fff8e1;
}
h1 {
  margin: 0;
  font-size: 40px;
  line-height: 1.2;
  color: #d11d61;
}
h2 {
  margin: 8px 0;
  font-size: 24px;
}
p {
  margin: 0 0 12px;
}
mark {
  background-color: #ffc21a;
}
` },
    checks: [
      ['One `h1` and one `h2`', d => d.querySelectorAll('h1').length === 1 && d.querySelectorAll('h2').length === 1],
      ['`strong` for the important word', d => d.querySelector('p strong')],
      ['`em` for the slanted word', d => d.querySelector('p em')],
      ['`mark` for the highlighted time', d => d.querySelector('p mark')],
      ['`br` for the new line inside a paragraph', d => d.querySelector('p br')]
    ],
    hints: ['There are two paragraphs. The second one has two lines.', 'Wrap only the word, not the whole line: `the <strong>rooftop</strong> at`.', 'The full stop after 3 pm is outside `mark`.']
  },
  {
    topic: '1.2-3', about: 'Lists, links, images and buttons', title: 'Show one kite',
    say: ['Make a small product page with a picture, a list, a link and a button.', 'The CSS is ready. The order of your tags matters.'],
    values: [['kite.svg', 'image file, ready to use'], ['rules.html', 'where the link goes']],
    html: { start: '', done: `<img src="kite.svg" alt="Pink and yellow paper kite">
<h1>Petkati kite</h1>
<ul>
  <li>Thin paper</li>
  <li>Bamboo frame</li>
  <li>Strong string</li>
</ul>
<p><a href="rules.html">Read the safety rules</a></p>
<button>Buy this kite</button>
` },
    css: { ready: true, start: `body {
  margin: 0;
  padding: 32px;
  font-family: Arial, sans-serif;
  font-size: 18px;
  line-height: 1.5;
  color: #14213d;
  background-color: #e6f1fb;
}
img {
  position: absolute;
  top: 64px;
  right: 24px;
  width: 130px;
}
h1 {
  margin: 0;
  font-size: 32px;
}
ul {
  margin: 8px 0;
  padding-left: 24px;
}
p {
  margin: 0 0 16px;
}
a {
  color: #1e66c9;
}
button {
  padding: 12px 24px;
  border: none;
  border-radius: 30px;
  font: bold 16px Arial, sans-serif;
  color: #14213d;
  background-color: #ffc21a;
}
` },
    checks: [
      ['The image has `alt` text', d => d.querySelector('img')?.alt.trim()],
      ['A `ul` with three `li`', d => d.querySelectorAll('ul > li').length === 3],
      ['The link is in a `p` and has an `href`', d => d.querySelector('p a')?.getAttribute('href')],
      ['A real `button`', d => d.querySelector('button')]
    ],
    hints: ['Order: image, heading, list, link, button.', 'An image has no closing tag: `<img src="kite.svg" alt="Paper kite">`.', 'Put the link in a paragraph: `<p><a href="rules.html">Read the safety rules</a></p>`.']
  },
  {
    topic: '1.2-4', about: 'HTML forms', title: 'Make the join form',
    say: ['A form with three questions and one button.', 'Join every label to its field, so a click on the label opens the field.'],
    values: [['Beginner', 'first choice in the list'], ['Expert', 'second choice']],
    html: { start: `<form>
  <h1>Join the club</h1>

</form>
`, done: `<form>
  <h1>Join the club</h1>
  <label for="name">Your name</label>
  <input type="text" id="name">
  <label for="email">Email</label>
  <input type="email" id="email">
  <label for="level">Level</label>
  <select id="level">
    <option>Beginner</option>
    <option>Expert</option>
  </select>
  <button>Join</button>
</form>
` },
    css: { ready: true, start: `body {
  margin: 0;
  padding: 20px 40px;
  font-family: Arial, sans-serif;
  color: #14213d;
  background-color: #cfe3f8;
}
h1 {
  margin: 0 0 8px;
  font-size: 26px;
}
label {
  display: block;
  margin-bottom: 4px;
  font-size: 15px;
  font-weight: bold;
}
input, select {
  display: block;
  box-sizing: border-box;
  width: 320px;
  height: 32px;
  margin-bottom: 8px;
  padding: 4px 8px;
  border: 1px solid #1e66c9;
  border-radius: 6px;
  font: 15px Arial, sans-serif;
  color: #14213d;
  background-color: white;
}
button {
  width: 320px;
  height: 38px;
  border: none;
  border-radius: 6px;
  font: bold 16px Arial, sans-serif;
  color: white;
  background-color: #d11d61;
}
` },
    checks: [
      ['One `text` input and one `email` input', d => d.querySelector('input[type="text"]') && d.querySelector('input[type="email"]')],
      ['A `select` with two `option` tags', d => d.querySelectorAll('select > option').length === 2],
      ['Three labels, each joined to a field', d => { const l = [...d.querySelectorAll('label')]; return l.length === 3 && l.every(x => x.control) && new Set(l.map(x => x.control)).size === 3; }],
      ['A `button` inside the `form`', d => d.querySelector('form button')]
    ],
    hints: ['`for` on the label and `id` on the field must be the same word.', '`<label for="email">Email</label>` then `<input type="email" id="email">`.', 'A list of choices is `<select id="level">` with `<option>` tags inside.']
  },
  {
    topic: '1.2-6', about: 'Three places for CSS', title: 'Paint from three places',
    say: ['CSS can live in three places. Use each one once.', 'External: in `style.css`, colour the page. Internal: in the `style` tag, colour the heading. Inline: with a `style` attribute, colour the last paragraph.'],
    values: [['#14213d', 'page background, external'], ['white', 'page text, external'], ['#ffc21a', 'heading text, internal'], ['#7fd1ff', 'last paragraph text, inline']],
    html: { start: `<!DOCTYPE html>
<html lang="en">
<head>
  <title>Shakrain</title>
  <link rel="stylesheet" href="style.css">
  <style>

  </style>
</head>
<body>
  <h1>Shakrain</h1>
  <p>The kite festival of Old Dhaka.</p>
  <p>It is on 14 January.</p>
</body>
</html>
`, done: `<!DOCTYPE html>
<html lang="en">
<head>
  <title>Shakrain</title>
  <link rel="stylesheet" href="style.css">
  <style>
    h1 {
      color: #ffc21a;
    }
  </style>
</head>
<body>
  <h1>Shakrain</h1>
  <p>The kite festival of Old Dhaka.</p>
  <p style="color: #7fd1ff;">It is on 14 January.</p>
</body>
</html>
` },
    css: { start: `body {
  margin: 0;
  padding: 40px;
  font: 22px Arial, sans-serif;

}
`, done: `body {
  margin: 0;
  padding: 40px;
  font: 22px Arial, sans-serif;
  color: white;
  background-color: #14213d;
}
` },
    checks: [
      ['External: page colours are in `style.css`', (d, css) => /background(-color)?\s*:/.test(css) && /[;{\s]color\s*:/.test(css)],
      ['Internal: `h1` is in the `style` tag', d => [...d.querySelectorAll('style:not([data-file])')].some(s => /h1\s*\{[^}]*color\s*:/.test(s.textContent))],
      ['Inline: the last `p` has a `style`', d => [...d.querySelectorAll('p')].pop()?.style.color]
    ],
    hints: ['`color` is for the letters. `background-color` is for what is behind them.', 'Inside the `style` tag you write normal CSS: `h1 { color: #ffc21a; }`.', 'Inline CSS has no selector and no curly braces: `<p style="color: #7fd1ff;">`.']
  },
  {
    topic: '1.2-7', about: 'CSS selectors', title: 'Pick the right kites',
    say: ['The HTML is ready. Read it and find which rows have a class or an id.', 'Use one selector of each kind.'],
    values: [['0', 'margin and padding of everything'], ['white', 'background of every `li`'], ['#b9c4d6', 'background of sold kites'], ['#ffc21a', 'background of the best kite'], ['#d11d61', 'text of `b` inside `li`']],
    html: { ready: true, start: `<h1>Kites for sale</h1>
<ul>
  <li>Petkati <b>60 taka</b></li>
  <li class="sold">Chandiyal <b>Sold</b></li>
  <li id="best">Chokhdar <b>80 taka</b></li>
  <li class="sold">Maladar <b>Sold</b></li>
</ul>
` },
    css: { start: `/* This part is ready */
body {
  font: 18px/24px Arial, sans-serif;
  background-color: #e6f1fb;
}
h1 {
  font-size: 28px;
  line-height: 64px;
  text-indent: 24px;
}
ul {
  list-style: none;
}
li {
  line-height: 40px;
  text-indent: 24px;
  border-bottom: 1px solid #14213d;
}

/* Write your rules here */

`, done: `/* This part is ready */
body {
  font: 18px/24px Arial, sans-serif;
  background-color: #e6f1fb;
}
h1 {
  font-size: 28px;
  line-height: 64px;
  text-indent: 24px;
}
ul {
  list-style: none;
}
li {
  line-height: 40px;
  text-indent: 24px;
  border-bottom: 1px solid #14213d;
}

/* Write your rules here */
* {
  margin: 0;
  padding: 0;
}
li {
  background-color: white;
}
.sold {
  background-color: #b9c4d6;
}
#best {
  background-color: #ffc21a;
}
li b {
  color: #d11d61;
}
` },
    checks: [
      ['Universal selector `*`', (d, css) => /(^|[}\s])\*\s*\{/.test(css)],
      ['Class selector `.sold`', (d, css) => /\.sold\s*\{/.test(css)],
      ['Id selector `#best`', (d, css) => /#best\s*\{/.test(css)],
      ['Combined selector `li b`', (d, css) => /\bli\s+b\s*\{/.test(css)]
    ],
    hints: ['A dot means class. A hash means id. A star means everything.', '`* { margin: 0; padding: 0; }` removes the space the browser adds.', '`li b` means: every `b` that is inside an `li`.']
  },
  {
    topic: '1.2-8', about: 'CSS box model', title: 'Build one box',
    say: ['A box has four layers: content, padding, border and margin.', 'Give this box its layers. The whole box must be 260px wide.'],
    values: [['200px', 'width'], ['100px', 'height'], ['24px', 'padding'], ['6px solid #d11d61', 'border'], ['40px', 'margin'], ['white', 'background']],
    html: { ready: true, start: `<div class="box">
  Paper, bamboo and string
</div>
` },
    css: { start: `body {
  margin: 0;
  padding: 1px;
  font: bold 24px/32px Arial, sans-serif;
  color: #14213d;
  background-color: #a9d0f5;
}

.box {

}
`, done: `body {
  margin: 0;
  padding: 1px;
  font: bold 24px/32px Arial, sans-serif;
  color: #14213d;
  background-color: #a9d0f5;
}

.box {
  width: 200px;
  height: 100px;
  padding: 24px;
  border: 6px solid #d11d61;
  margin: 40px;
  background-color: white;
}
` },
    checks: [
      ['`padding` is used', d => parseFloat(getComputedStyle(d.querySelector('.box')).paddingLeft) > 0],
      ['`border` is used', d => parseFloat(getComputedStyle(d.querySelector('.box')).borderLeftWidth) > 0],
      ['`margin` is used', d => parseFloat(getComputedStyle(d.querySelector('.box')).marginLeft) > 0],
      ['The box is 260px wide', d => d.querySelector('.box').offsetWidth === 260]
    ],
    hints: ['Padding is inside the border. Margin is outside it.', '200 + 24 + 24 + 6 + 6 = 260. Width, two paddings, two borders.', 'A border needs three things: `border: 6px solid #d11d61;`.']
  },
  {
    topic: '1.2-9', about: 'Font and background', title: 'Design the poster',
    say: ['The HTML is ready. Style the letters and what is behind them.', 'The kite is a background image. It shows only once, in the bottom right corner.'],
    values: [['Georgia, serif', 'font of the poster'], ['#ffc21a', 'background colour'], ['url("kite.svg")', 'background image'], ['140px', 'background size'], ['52px', 'heading size'], ['normal', 'heading weight'], ['22px', 'paragraph size'], ['italic', 'paragraph style']],
    html: { ready: true, start: `<section id="poster">
  <h1>Shakrain</h1>
  <p>Look up. The sky is full.</p>
</section>
` },
    css: { start: `${RESET}
#poster {
  height: 300px;
  padding: 32px;
  color: #14213d;

}

h1 {

}

p {

}
`, done: `${RESET}
#poster {
  height: 300px;
  padding: 32px;
  color: #14213d;
  font-family: Georgia, serif;
  background-color: #ffc21a;
  background-image: url("kite.svg");
  background-repeat: no-repeat;
  background-position: right bottom;
  background-size: 140px;
}

h1 {
  font-size: 52px;
  font-weight: normal;
}

p {
  font-size: 22px;
  font-style: italic;
}
` },
    checks: [
      ['The poster uses Georgia', d => /georgia/i.test(getComputedStyle(d.querySelector('#poster')).fontFamily)],
      ['The kite is a background image', d => getComputedStyle(d.querySelector('#poster')).backgroundImage.includes('url')],
      ['The kite does not repeat', d => getComputedStyle(d.querySelector('#poster')).backgroundRepeat === 'no-repeat'],
      ['The paragraph is italic', d => getComputedStyle(d.querySelector('p')).fontStyle === 'italic']
    ],
    hints: ['Put `font-family` on `#poster`. The heading and paragraph take it from their parent.', '`background-repeat: no-repeat;` shows the image once.', '`background-position: right bottom;` moves it to the corner. `background-size: 140px;` sets its width.']
  },
  {
    topic: '1.2-10', about: 'display, visibility and box-shadow', title: 'Hide and line up',
    say: ['Put the cards next to each other and give them a shadow.', 'The old notice must leave no space. The lent kite must leave an empty space.'],
    values: [['112px', 'card width'], ['8px', 'card padding'], ['white', 'card background'], ['0 8px 16px #7d9cc4', 'card shadow']],
    html: { ready: true, start: `<p class="old">This notice is old.</p>
<h1>Our kites</h1>
<div class="card">
  <img src="kite.svg" alt="">
  Petkati
</div>
<div class="card lent">
  <img src="kite.svg" alt="">
  Lent
</div>
<div class="card">
  <img src="kite.svg" alt="">
  Maladar
</div>
` },
    css: { start: `${RESET}
body {
  padding: 24px;
  font: bold 16px/24px Arial, sans-serif;
  text-align: center;
  color: #14213d;
  background-color: #cfe3f8;
}
h1 {
  margin-bottom: 16px;
}
img {
  display: block;
  width: 96px;
}

.card {

}

.old {

}

.lent {

}
`, done: `${RESET}
body {
  padding: 24px;
  font: bold 16px/24px Arial, sans-serif;
  text-align: center;
  color: #14213d;
  background-color: #cfe3f8;
}
h1 {
  margin-bottom: 16px;
}
img {
  display: block;
  width: 96px;
}

.card {
  display: inline-block;
  width: 112px;
  padding: 8px;
  background-color: white;
  box-shadow: 0 8px 16px #7d9cc4;
}

.old {
  display: none;
}

.lent {
  visibility: hidden;
}
` },
    checks: [
      ['Cards are `inline-block`', d => getComputedStyle(d.querySelector('.card')).display === 'inline-block'],
      ['Cards have a `box-shadow`', d => getComputedStyle(d.querySelector('.card')).boxShadow !== 'none'],
      ['The old notice is gone with `display`', d => getComputedStyle(d.querySelector('.old')).display === 'none'],
      ['The lent kite is hidden with `visibility`', d => getComputedStyle(d.querySelector('.lent')).visibility === 'hidden']
    ],
    hints: ['A `div` takes a whole line. `display: inline-block;` lets boxes sit side by side.', '`display: none;` removes the box. `visibility: hidden;` hides it but keeps its place.', 'Shadow order: right, down, blur, colour. `box-shadow: 0 8px 16px #7d9cc4;`']
  },
  {
    topic: '1.2-11', about: 'Module 1.2 final', title: 'Make a kite card alone',
    say: ['The last kite. Write the HTML and the CSS yourself.', 'One card with an image, a heading, a paragraph and a button.'],
    values: [['#1e66c9', 'page background'], ['Arial, sans-serif', 'font'], ['240px', 'card width'], ['24px 80px', 'card margin'], ['16px', 'card padding and card corners'], ['white', 'card background'], ['0 12px 24px #14213d', 'card shadow'], ['96px', 'image width'], ['28px', 'heading size'], ['12px', 'space under the paragraph'], ['10px 24px', 'button padding'], ['30px', 'button corners'], ['bold 16px Arial', 'button `font`'], ['#ffc21a', 'button background']],
    html: { start: `<div class="card">

</div>
`, done: `<div class="card">
  <img src="kite.svg" alt="Pink and yellow paper kite">
  <h1>Petkati</h1>
  <p>60 taka</p>
  <button>Buy kite</button>
</div>
` },
    css: { start: `${RESET}
body {

}

.card {
  text-align: center;

}
`, done: `${RESET}
body {
  font-family: Arial, sans-serif;
  background-color: #1e66c9;
}

.card {
  text-align: center;
  width: 240px;
  margin: 24px 80px;
  padding: 16px;
  border-radius: 16px;
  background-color: white;
  box-shadow: 0 12px 24px #14213d;
}

img {
  width: 96px;
}

h1 {
  font-size: 28px;
}

p {
  margin-bottom: 12px;
}

button {
  padding: 10px 24px;
  border: none;
  border-radius: 30px;
  font: bold 16px Arial;
  background-color: #ffc21a;
}
` },
    checks: [
      ['Image with `alt` text', d => d.querySelector('.card img')?.alt.trim()],
      ['`h1`, `p` and `button` inside the card', d => ['h1', 'p', 'button'].every(t => d.querySelector('.card ' + t))],
      ['The card has round corners', d => parseFloat(getComputedStyle(d.querySelector('.card') || d.body).borderTopLeftRadius) > 0],
      ['The card has a shadow', d => getComputedStyle(d.querySelector('.card') || d.body).boxShadow !== 'none']
    ],
    hints: ['Write the HTML first. The words are in the picture: Petkati, 60 taka, Buy kite.', 'Style from outside to inside: page, card, image, heading, paragraph, button.', 'A button has its own border. Remove it with `border: none;`.']
  }
];
