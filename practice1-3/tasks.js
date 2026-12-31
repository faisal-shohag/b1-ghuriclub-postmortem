// The ten tasks of module 1.3. The fields are explained in ../practice1-2/tasks.js.
const MODULE = { id: '1-3', end: 'You finished module 1.3. You can build a navbar, a banner and cards with Flexbox.' };
const RESET = `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
`;

const TASKS = [
  {
    topic: '1.3-1', about: 'Video, audio and iframe', title: 'Add three players',
    say: ['Under the heading, add a video, then a YouTube player, then a sound player.', 'Here the players are still pictures, so they do not play. In your own project they will.'],
    values: [['kites.mp4', 'video file'], ['https://www.youtube.com/embed/M7lc1UVf-VE', 'address for the YouTube player'], ['wind.mp3', 'sound file']],
    html: { start: `<h1>Watch and listen</h1>

`, done: `<h1>Watch and listen</h1>
<video src="kites.mp4" controls></video>
<iframe src="https://www.youtube.com/embed/M7lc1UVf-VE" title="YouTube video"></iframe>
<audio src="wind.mp3" controls></audio>
` },
    css: { ready: true, start: `body {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin: 0;
  padding: 24px;
  font-family: Arial, sans-serif;
  color: #14213d;
  background-color: #cfe3f8;
}
h1 {
  width: 100%;
  margin: 0;
  font-size: 30px;
  line-height: 36px;
}
video, iframe {
  width: 168px;
  height: 126px;
  border: none;
}
audio {
  width: 352px;
  height: 48px;
}
` },
    checks: [
      ['`video` has the right file and `controls`', d => d.querySelector('video[controls]')?.outerHTML.includes('kites.mp4')],
      ['`audio` has the right file and `controls`', d => d.querySelector('audio[controls]')?.outerHTML.includes('wind.mp3')],
      ['`iframe` has the YouTube embed address', d => /youtube(-nocookie)?\.com\/embed\/\w/.test(d.querySelector('iframe')?.getAttribute('src'))],
      ['`iframe` has a `title`', d => d.querySelector('iframe')?.title.trim()]
    ],
    hints: ['Order: heading, `video`, `iframe`, `audio`. Each one needs a closing tag.', '`controls` is one word with no value: `<video src="kites.mp4" controls></video>`.', 'An `iframe` shows another page inside yours: `<iframe src="..." title="YouTube video"></iframe>`.']
  },
  {
    topic: '1.3-2', about: 'Tags with a meaning', title: 'Name every part',
    say: ['This page uses `div` for everything, so the browser does not know what each part is. The CSS cannot find the parts either.', 'Change every `div` to the right tag. Keep the words.'],
    tree: `body
├─ header
│  ├─ h1
│  └─ nav        2 links
├─ main
│  └─ section
│     ├─ h2
│     ├─ article
│     └─ article
└─ footer`,
    values: [['header', 'top of the page'], ['nav', 'menu links'], ['main', 'the main part, only one'], ['section', 'one topic with a heading'], ['article', 'a piece that makes sense alone'], ['footer', 'bottom of the page']],
    html: { start: `<div>
  <h1>Ghuri Club</h1>
  <div>
    <a href="kites.html">Kites</a>
    <a href="rules.html">Rules</a>
  </div>
</div>
<div>
  <div>
    <h2>Club news</h2>
    <div>Shakrain is on 14 January.</div>
    <div>New kites are here.</div>
  </div>
</div>
<div>Old Dhaka, Bangladesh</div>
`, done: `<header>
  <h1>Ghuri Club</h1>
  <nav>
    <a href="kites.html">Kites</a>
    <a href="rules.html">Rules</a>
  </nav>
</header>
<main>
  <section>
    <h2>Club news</h2>
    <article>Shakrain is on 14 January.</article>
    <article>New kites are here.</article>
  </section>
</main>
<footer>Old Dhaka, Bangladesh</footer>
` },
    css: { ready: true, start: `body {
  margin: 0;
  font: 16px/24px Arial, sans-serif;
  color: #14213d;
}
h1, h2 {
  margin: 0;
  font-size: 24px;
  line-height: 32px;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px;
  padding: 0 24px;
  color: white;
  background-color: #14213d;
}
nav a {
  margin-left: 16px;
  color: #ffc21a;
}
main {
  height: 156px;
  padding: 16px 24px;
  background-color: #a9d0f5;
}
section {
  padding: 12px 16px;
  border-radius: 12px;
  background-color: white;
}
article {
  margin-top: 8px;
  padding: 6px 12px;
  border-left: 6px solid #d11d61;
  background-color: #e6f1fb;
}
footer {
  height: 48px;
  line-height: 48px;
  text-align: center;
  background-color: #ffc21a;
}
` },
    checks: [
      ['`nav` is inside `header`', d => d.querySelector('body > header > nav')],
      ['One `main` with a `section` in it', d => d.querySelectorAll('main').length === 1 && d.querySelector('main > section')],
      ['Two `article` tags inside the `section`', d => d.querySelectorAll('section > article').length === 2],
      ['`footer` comes after `main`', d => d.querySelector('main + footer')],
      ['No `div` is left', d => d.querySelector('header') && !d.querySelector('div')]
    ],
    hints: ['Change the opening tag and its closing tag: `<div>` and `</div>` become `<header>` and `</header>`.', 'The links are a menu, so their box is `nav`. Each line of news is an `article`.', 'Use the tree. The second big `div` is `main` and the `div` inside it is `section`.']
  },
  {
    topic: '1.3-3', about: 'More form fields', title: 'Book a kite class',
    say: ['Finish the form: choose a day, tick a box, write a message and send.', 'The CSS is ready. Write only HTML.'],
    tree: `form
├─ h1
├─ p         2 labels, a radio in each
├─ p         1 label, a checkbox in it
├─ label     for the message
├─ textarea
└─ button`,
    values: [['Friday', 'first day'], ['Saturday', 'second day'], ['I need a kite', 'text of the checkbox'], ['Your message', 'label of the message'], ['Book my place', 'button']],
    html: { start: `<form>
  <h1>Book a kite class</h1>

</form>
`, done: `<form>
  <h1>Book a kite class</h1>
  <p>
    <label><input type="radio" name="day"> Friday</label>
    <label><input type="radio" name="day"> Saturday</label>
  </p>
  <p>
    <label><input type="checkbox" name="kite"> I need a kite</label>
  </p>
  <label for="message">Your message</label>
  <textarea id="message" name="message"></textarea>
  <button type="submit">Book my place</button>
</form>
` },
    css: { ready: true, start: `body {
  margin: 0;
  padding: 16px 40px;
  font: 16px/24px Arial, sans-serif;
  color: #14213d;
  background-color: #fff8e1;
}
h1 {
  margin: 0 0 8px;
  font-size: 26px;
  line-height: 32px;
}
p {
  margin: 0 0 8px;
}
p label {
  margin-right: 16px;
}
input {
  width: 16px;
  height: 16px;
  margin: 0 4px 0 0;
  vertical-align: -2px;
}
textarea {
  display: block;
  box-sizing: border-box;
  width: 320px;
  height: 72px;
  margin: 4px 0 12px;
  border: 2px solid #1e66c9;
  border-radius: 6px;
  resize: none;
  background-color: white;
}
button {
  width: 320px;
  height: 40px;
  border: none;
  border-radius: 6px;
  font: bold 16px Arial, sans-serif;
  color: white;
  background-color: #d11d61;
}
` },
    checks: [
      ['Two radios with the same `name`, so only one can be chosen', d => { const r = [...d.querySelectorAll('input[type="radio"]')]; return r.length === 2 && r[0].name && r[0].name === r[1].name; }],
      ['One `checkbox`', d => d.querySelectorAll('input[type="checkbox"]').length === 1],
      ['Every field has a `label`', d => { const f = [...d.querySelectorAll('input, textarea')]; return f.length === 4 && f.every(x => x.labels.length); }],
      ['A submit `button` inside the `form`', d => d.querySelector('form button')?.type === 'submit']
    ],
    hints: ['A radio can sit inside its label: `<label><input type="radio" name="day"> Friday</label>`.', 'The checkbox works the same way: `<label><input type="checkbox"> I need a kite</label>`.', '`textarea` needs a closing tag. Join it with its label: `for="message"` and `id="message"`.']
  },
  {
    topic: '1.3-4', about: 'Flexbox: display, direction, items', title: 'Row and column',
    say: ['The HTML is ready. Put the kites in a row and the steps in a column.', '`justify-content` moves items along the direction. `align-items` moves them across it.'],
    values: [['flex', '`display` of both boxes'], ['space-between', '`justify-content` of the row'], ['center', '`align-items` of both boxes'], ['column', '`flex-direction` of the steps'], ['8px', '`gap` between the steps']],
    html: { ready: true, start: `<div class="kites">
  <img src="kite.svg" alt="Big kite" width="80">
  <img src="kite.svg" alt="Small kite" width="40">
  <img src="kite.svg" alt="Middle kite" width="60">
</div>
<div class="steps">
  <span>Hold the kite</span>
  <span>Run</span>
  <span>Let it go</span>
</div>
` },
    css: { start: `/* This part is ready */
${RESET}body {
  padding: 16px;
  font: bold 16px/32px Arial, sans-serif;
  color: #14213d;
  background-color: #1e66c9;
}
.kites, .steps {
  height: 128px;
  padding: 8px 16px;
  border-radius: 12px;
  background-color: white;
}
.steps {
  margin-top: 12px;
}
span {
  padding: 0 16px;
  border-radius: 16px;
  background-color: #ffc21a;
}

/* Write your rules here */
.kites {

}

.steps {

}
`, done: `/* This part is ready */
${RESET}body {
  padding: 16px;
  font: bold 16px/32px Arial, sans-serif;
  color: #14213d;
  background-color: #1e66c9;
}
.kites, .steps {
  height: 128px;
  padding: 8px 16px;
  border-radius: 12px;
  background-color: white;
}
.steps {
  margin-top: 12px;
}
span {
  padding: 0 16px;
  border-radius: 16px;
  background-color: #ffc21a;
}

/* Write your rules here */
.kites {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.steps {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
` },
    checks: [
      ['Both boxes use `display: flex`', d => ['.kites', '.steps'].every(s => getComputedStyle(d.querySelector(s)).display === 'flex')],
      ['The kites are a row', d => { const s = getComputedStyle(d.querySelector('.kites')); return s.display === 'flex' && s.flexDirection === 'row'; }],
      ['The steps are a column', d => getComputedStyle(d.querySelector('.steps')).flexDirection === 'column']
    ],
    hints: ['Write `display: flex;` on the parent, not on the items. A row is the normal direction.', '`justify-content: space-between;` puts the first and last kite at the edges.', 'For the steps: `flex-direction: column;`, then `align-items: center;` and `gap: 8px;`.']
  },
  {
    topic: '1.3-5', about: 'Navbar and links between files', title: 'Build the navbar',
    say: ['Three pages, one menu. Write a navbar with the club name on the left and a list of links on the right.', 'A link to another file of your site needs only the file name.'],
    tree: `nav
├─ a         Ghuri Club
└─ ul
   ├─ li     a: Kites
   └─ li     a: Rules`,
    values: [['index.html', 'where Ghuri Club goes'], ['kites.html', 'where Kites goes'], ['rules.html', 'where Rules goes'], ['16px 24px', 'navbar padding'], ['#14213d', 'navbar background'], ['24px', '`gap` in the list'], ['white', 'link colour']],
    html: { start: `<nav>

</nav>
<main>
  <h1>Welcome</h1>
  <p>Pick a page from the menu.</p>
</main>
`, done: `<nav>
  <a href="index.html">Ghuri Club</a>
  <ul>
    <li><a href="kites.html">Kites</a></li>
    <li><a href="rules.html">Rules</a></li>
  </ul>
</nav>
<main>
  <h1>Welcome</h1>
  <p>Pick a page from the menu.</p>
</main>
` },
    css: { start: `${RESET}body {
  font: 18px/32px Arial, sans-serif;
  color: #14213d;
  background-color: #cfe3f8;
}
main {
  padding: 48px 24px;
}

nav {

}

ul {

}

a {

}
`, done: `${RESET}body {
  font: 18px/32px Arial, sans-serif;
  color: #14213d;
  background-color: #cfe3f8;
}
main {
  padding: 48px 24px;
}

nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  background-color: #14213d;
}

ul {
  display: flex;
  gap: 24px;
  list-style: none;
}

a {
  color: white;
  text-decoration: none;
}
` },
    checks: [
      ['The links go to `index.html`, `kites.html` and `rules.html`', d => ['index', 'kites', 'rules'].every(f => d.querySelector(`nav a[href="${f}.html"], nav a[href="./${f}.html"]`))],
      ['A `ul` with two `li` inside `nav`', d => d.querySelectorAll('nav ul > li').length === 2],
      ['The navbar uses Flexbox', d => getComputedStyle(d.querySelector('nav') || d.body).display === 'flex']
    ],
    hints: ['A list item with a link: `<li><a href="kites.html">Kites</a></li>`.', 'The `nav` has two children, `a` and `ul`. `justify-content: space-between;` pushes them apart.', 'The `ul` is a flex box too. `list-style: none;` removes the dots and `text-decoration: none;` removes the lines.']
  },
  {
    topic: '1.3-6', about: 'A banner with Flexbox', title: 'Make the hero',
    say: ['The hero is the first thing people see. Words on the left, picture on the right.', 'Put the words in one box. Then the hero has only two items.'],
    tree: `section.hero
├─ div
│  ├─ h1       Fly with us
│  ├─ p        Free class every Friday.
│  └─ button   Join now
└─ img         kite.svg`,
    values: [['kite.svg', 'image file, ready to use'], ['300px', 'hero height'], ['32px', 'hero padding'], ['#1e66c9', 'hero background'], ['white', 'hero text colour'], ['140px', 'image width']],
    html: { start: `<section class="hero">

</section>
`, done: `<section class="hero">
  <div>
    <h1>Fly with us</h1>
    <p>Free class every Friday.</p>
    <button>Join now</button>
  </div>
  <img src="kite.svg" alt="Pink and yellow paper kite">
</section>
` },
    css: { start: `${RESET}body {
  font: 16px/24px Arial, sans-serif;
}
h1 {
  font-size: 32px;
  line-height: 40px;
}
p {
  margin: 8px 0 16px;
}
button {
  padding: 12px 24px;
  border: none;
  border-radius: 30px;
  font: bold 16px Arial, sans-serif;
  color: #14213d;
  background-color: #ffc21a;
}

.hero {

}

img {

}
`, done: `${RESET}body {
  font: 16px/24px Arial, sans-serif;
}
h1 {
  font-size: 32px;
  line-height: 40px;
}
p {
  margin: 8px 0 16px;
}
button {
  padding: 12px 24px;
  border: none;
  border-radius: 30px;
  font: bold 16px Arial, sans-serif;
  color: #14213d;
  background-color: #ffc21a;
}

.hero {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 300px;
  padding: 32px;
  color: white;
  background-color: #1e66c9;
}

img {
  width: 140px;
}
` },
    checks: [
      ['The hero has two items: a `div` and an `img`', d => { const h = d.querySelector('.hero'); return h?.children.length === 2 && h.querySelector(':scope > div') && h.querySelector(':scope > img'); }],
      ['`h1`, `p` and `button` are in the `div`', d => ['h1', 'p', 'button'].every(t => d.querySelector('.hero div ' + t))],
      ['The image has `alt` text', d => d.querySelector('.hero img')?.alt.trim()],
      ['The hero uses Flexbox', d => getComputedStyle(d.querySelector('.hero') || d.body).display === 'flex']
    ],
    hints: ['Write the HTML first. The `div` closes before the `img`.', 'On `.hero`: `display: flex;` and `justify-content: space-between;`.', '`align-items: center;` puts the words in the middle of the height. It needs `height: 300px;` to have space.']
  },
  {
    topic: '1.3-7', about: 'Card section', title: 'Three kite cards',
    say: ['One card is ready in the HTML. Make two more like it, then style all of them with one class.', 'The words and prices are in the picture.'],
    values: [['card', 'class of every card'], ['kite.svg', 'image of every card'], ['15px', '`gap` between cards'], ['110px', 'card width'], ['12px', 'card padding and card corners'], ['white', 'card background'], ['0 8px 16px #7d9cc4', 'card shadow']],
    html: { start: `<h1>Our kites</h1>
<section class="cards">
  <div class="card">
    <img src="kite.svg" alt="Petkati kite">
    <h2>Petkati</h2>
    <p>60 taka</p>
  </div>

</section>
`, done: `<h1>Our kites</h1>
<section class="cards">
  <div class="card">
    <img src="kite.svg" alt="Petkati kite">
    <h2>Petkati</h2>
    <p>60 taka</p>
  </div>
  <div class="card">
    <img src="kite.svg" alt="Chokhdar kite">
    <h2>Chokhdar</h2>
    <p>80 taka</p>
  </div>
  <div class="card">
    <img src="kite.svg" alt="Maladar kite">
    <h2>Maladar</h2>
    <p>90 taka</p>
  </div>
</section>
` },
    css: { start: `${RESET}body {
  padding: 20px;
  font: 16px/24px Arial, sans-serif;
  text-align: center;
  color: #14213d;
  background-color: #cfe3f8;
}
h1 {
  margin-bottom: 20px;
  font-size: 28px;
  line-height: 36px;
}
h2 {
  font-size: 16px;
}
img {
  width: 72px;
}

.cards {

}

.card {

}
`, done: `${RESET}body {
  padding: 20px;
  font: 16px/24px Arial, sans-serif;
  text-align: center;
  color: #14213d;
  background-color: #cfe3f8;
}
h1 {
  margin-bottom: 20px;
  font-size: 28px;
  line-height: 36px;
}
h2 {
  font-size: 16px;
}
img {
  width: 72px;
}

.cards {
  display: flex;
  gap: 15px;
}

.card {
  width: 110px;
  padding: 12px;
  border-radius: 12px;
  background-color: white;
  box-shadow: 0 8px 16px #7d9cc4;
}
` },
    checks: [
      ['Three cards inside `.cards`', d => d.querySelectorAll('.cards > .card').length === 3],
      ['Every card has an image with `alt`, a heading and a price', d => [...d.querySelectorAll('.card')].every(c => c.querySelector('img')?.alt.trim() && c.querySelector('h2') && c.querySelector('p')) && d.querySelectorAll('.card').length === 3],
      ['`.cards` uses Flexbox', d => getComputedStyle(d.querySelector('.cards') || d.body).display === 'flex'],
      ['The cards have a shadow', d => getComputedStyle(d.querySelector('.card') || d.body).boxShadow !== 'none']
    ],
    hints: ['Copy the whole first card, from `<div class="card">` to its `</div>`. Paste it twice and change the words.', '`.cards` is the parent of all cards. It gets `display: flex;` and `gap: 15px;`.', '`.card` is one card. Give it width, padding, border-radius, background-color and box-shadow.']
  },
  {
    topic: '1.3-8', about: 'HTML summary, by hand', title: 'Write a whole page',
    say: ['Start from an empty file. Type every tag yourself, without copying or asking an AI.', 'The CSS is ready. If your tree is right, the page looks right.'],
    tree: `body
├─ header
│  ├─ h1        Kite class
│  └─ nav       2 links
├─ main
│  ├─ section
│  │  ├─ h2     Bring these
│  │  └─ ul     3 items
│  └─ form
│     ├─ label
│     ├─ input
│     └─ button
└─ footer`,
    values: [['index.html', 'where Home goes'], ['rules.html', 'where Rules goes'], ['email', 'type of the field']],
    html: { start: '', done: `<header>
  <h1>Kite class</h1>
  <nav>
    <a href="index.html">Home</a>
    <a href="rules.html">Rules</a>
  </nav>
</header>
<main>
  <section>
    <h2>Bring these</h2>
    <ul>
      <li>Water</li>
      <li>A hat</li>
      <li>Good shoes</li>
    </ul>
  </section>
  <form>
    <label for="email">Your email</label>
    <input type="email" id="email">
    <button>Join</button>
  </form>
</main>
<footer>See you on the rooftop</footer>
` },
    css: { ready: true, start: `* {
  box-sizing: border-box;
}
body {
  margin: 0;
  font: 16px/24px Arial, sans-serif;
  color: #14213d;
  background-color: #e6f1fb;
}
h1, h2 {
  margin: 0;
  font-size: 22px;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px;
  padding: 0 20px;
  color: white;
  background-color: #d11d61;
}
nav a {
  margin-left: 16px;
  color: white;
}
main {
  display: flex;
  gap: 20px;
  height: 188px;
  padding: 20px;
}
section, form {
  width: 170px;
  height: 148px;
  padding: 16px;
  border-radius: 12px;
  background-color: white;
}
ul {
  margin: 12px 0 0;
  padding-left: 20px;
}
label, input, button {
  display: block;
  width: 138px;
}
label {
  font-weight: bold;
}
input {
  height: 32px;
  margin: 8px 0 12px;
  border: 1px solid #1e66c9;
  border-radius: 6px;
  background-color: white;
}
button {
  height: 40px;
  border: none;
  border-radius: 6px;
  font: bold 16px Arial, sans-serif;
  color: #14213d;
  background-color: #ffc21a;
}
footer {
  height: 48px;
  line-height: 48px;
  text-align: center;
  color: white;
  background-color: #14213d;
}
` },
    checks: [
      ['`header` with `h1` and `nav`', d => d.querySelector('header h1') && d.querySelector('header nav')],
      ['`main` holds a `section` and a `form`', d => d.querySelector('main > section') && d.querySelector('main > form')],
      ['A `ul` with three `li`', d => d.querySelectorAll('section ul > li').length === 3],
      ['The label is joined to an `email` input', d => d.querySelector('form label')?.control?.type === 'email'],
      ['`footer` comes after `main`', d => d.querySelector('main + footer')]
    ],
    hints: ['Write the three big parts first: `header`, `main` and `footer`. Then fill them.', 'In `main` write `<section> ... </section>` and after it `<form> ... </form>`.', '`<label for="email">Your email</label>` goes with `<input type="email" id="email">`.']
  },
  {
    topic: '1.3-A', about: 'Advanced: variables, :is and :has', title: 'Smart selectors',
    say: ['A custom property keeps one value in one place. Name it with two dashes and use it with `var()`.', '`:is()` picks any tag in its list. `:has()` picks a parent by what is inside it. The HTML stays as it is.'],
    values: [['--pink: #d11d61', 'first property, in `:root`'], ['--sun: #ffc21a', 'second property, in `:root`'], [':is(h1, h2, b)', 'text is pink'], ['.card:has(.new)', 'background is sun']],
    html: { ready: true, start: `<h1>Kites this week</h1>
<div class="card">
  <h2>Petkati</h2>
  <b>60 taka</b>
</div>
<div class="card">
  <h2>Chokhdar</h2>
  <span class="new">New</span>
  <b>80 taka</b>
</div>
<div class="card">
  <h2>Maladar</h2>
  <b>90 taka</b>
</div>
` },
    css: { start: `/* This part is ready */
${RESET}body {
  padding: 16px 24px;
  font: 18px/24px Arial, sans-serif;
  color: #14213d;
  background-color: #e6f1fb;
}
h1 {
  font-size: 28px;
  line-height: 48px;
}
h2 {
  flex: 1;
  font-size: 20px;
}
.card {
  display: flex;
  align-items: center;
  gap: 16px;
  height: 60px;
  margin-top: 12px;
  padding: 0 16px;
  border-radius: 12px;
  background-color: white;
}

/* Write your rules here */
:root {

}

`, done: `/* This part is ready */
${RESET}body {
  padding: 16px 24px;
  font: 18px/24px Arial, sans-serif;
  color: #14213d;
  background-color: #e6f1fb;
}
h1 {
  font-size: 28px;
  line-height: 48px;
}
h2 {
  flex: 1;
  font-size: 20px;
}
.card {
  display: flex;
  align-items: center;
  gap: 16px;
  height: 60px;
  margin-top: 12px;
  padding: 0 16px;
  border-radius: 12px;
  background-color: white;
}

/* Write your rules here */
:root {
  --pink: #d11d61;
  --sun: #ffc21a;
}

:is(h1, h2, b) {
  color: var(--pink);
}

.card:has(.new) {
  background-color: var(--sun);
}
` },
    checks: [
      ['Two custom properties in `:root`', (d, css) => (css.match(/:root\s*\{([^}]*)\}/)?.[1].match(/--[\w-]+\s*:/g) || []).length >= 2],
      ['Colours come from `var()`', (d, css) => (css.match(/:\s*var\(\s*--/g) || []).length >= 2],
      ['`:is()` is used', (d, css) => /:is\([^)]+\)[^{}]*\{/.test(css)],
      ['`:has()` is used', (d, css) => /:has\([^)]+\)[^{}]*\{/.test(css)]
    ],
    hints: ['`:root { --pink: #d11d61; }` makes the property. `color: var(--pink);` uses it.', '`:is(h1, h2, b)` is a short way to write `h1, h2, b`.', '`.card:has(.new)` means: a card that has something with the class `new` inside it.']
  },
  {
    topic: '1.3-R', about: 'Flexbox recap', title: 'Four Flexbox drills',
    say: ['Four rows with the same three boxes. Move them with Flexbox only.', 'Look at the numbers. In the last row they go backwards.'],
    values: [['flex', '`display` of every `.row`'], ['center', '`align-items` of every `.row`'], ['center', '`justify-content` of `.one`'], ['flex-end', '`justify-content` of `.two`'], ['space-between', '`justify-content` of `.three`'], ['row-reverse', '`flex-direction` of `.four`'], ['12px', '`gap` of `.four`']],
    html: { ready: true, start: `<div class="row one"><b>1</b><b>2</b><b>3</b></div>
<div class="row two"><b>1</b><b>2</b><b>3</b></div>
<div class="row three"><b>1</b><b>2</b><b>3</b></div>
<div class="row four"><b>1</b><b>2</b><b>3</b></div>
` },
    css: { start: `/* This part is ready */
${RESET}body {
  padding: 12px;
  background-color: #14213d;
}
.row {
  height: 60px;
  margin-bottom: 12px;
  padding: 0 12px;
  border-radius: 10px;
  background-color: #cfe3f8;
}
b {
  width: 40px;
  border-radius: 8px;
  font: bold 20px/40px Arial, sans-serif;
  text-align: center;
  color: white;
  background-color: #d11d61;
}

/* Write your rules here */
.row {

}

.one {

}

.two {

}

.three {

}

.four {

}
`, done: `/* This part is ready */
${RESET}body {
  padding: 12px;
  background-color: #14213d;
}
.row {
  height: 60px;
  margin-bottom: 12px;
  padding: 0 12px;
  border-radius: 10px;
  background-color: #cfe3f8;
}
b {
  width: 40px;
  border-radius: 8px;
  font: bold 20px/40px Arial, sans-serif;
  text-align: center;
  color: white;
  background-color: #d11d61;
}

/* Write your rules here */
.row {
  display: flex;
  align-items: center;
}

.one {
  justify-content: center;
}

.two {
  justify-content: flex-end;
}

.three {
  justify-content: space-between;
}

.four {
  flex-direction: row-reverse;
  gap: 12px;
}
` },
    checks: [
      ['Every row uses Flexbox', d => [...d.querySelectorAll('.row')].every(r => getComputedStyle(r).display === 'flex')],
      ['Row 1 is in the centre', d => getComputedStyle(d.querySelector('.one')).justifyContent === 'center'],
      ['Row 3 has space between', d => getComputedStyle(d.querySelector('.three')).justifyContent === 'space-between'],
      ['Row 4 goes backwards', d => getComputedStyle(d.querySelector('.four')).flexDirection === 'row-reverse']
    ],
    hints: ['Start with `.row`. Its `display: flex;` works for all four rows.', 'Rows 1, 2 and 3 need one line each: `justify-content` with the right word.', 'Row 4: `flex-direction: row-reverse;` starts from the right side. Then add `gap: 12px;`.']
  }
];
