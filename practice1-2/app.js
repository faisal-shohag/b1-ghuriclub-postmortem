const $ = s => document.querySelector(s);
const PASS = 90, KEY = 'web-postmortem-practice' + MODULE.id;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rich = s => esc(s).replace(/`(.+?)`/g, '<code>$1</code>');

/* Saved work: best match, stars, opened hints and code of every task. */
let save = { now: 0, tasks: {} };
try { save = { ...save, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* broken or blocked storage: start fresh */ }
if (!TASKS[save.now]) save.now = 0;
const mine = i => save.tasks[i] ??= { best: 0, stars: 0, hints: 0 };
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* private mode: play without saving */ } };
const task = () => TASKS[save.now];
// A task can be looked at in several ways: other screen sizes, scrolled down, or with the mouse on something.
const ONE_VIEW = [{ w: 400, h: 300 }];
const viewsOf = t => t.views ?? ONE_VIEW;
let seen = 0; // The view on screen now.

/* Kites: four real patterns of Old Dhaka in changing colours. */
const COLOURS = [['#e0246b', '#ffc21a'], ['#0b8a5a', '#ffffff'], ['#ffc21a', '#14213d'], ['#f4511e', '#ffffff'], ['#7fd1ff', '#d11d61'], ['#ffffff', '#e0246b'], ['#14213d', '#7fd1ff'], ['#ffc21a', '#0b8a5a'], ['#0b8a5a', '#ffc21a'], ['#e0246b', '#ffffff']];
function kite(i, prefix = 'k') {
  const [a, b] = COLOURS[i], id = prefix + i;
  const pattern = [
    `<path d="M0 116H240V300H0Z" fill="${b}"/>`,
    `<circle cx="120" cy="112" r="50" fill="${b}"/><circle cx="120" cy="94" r="46" fill="${a}"/>`,
    `<g fill="${b}"><circle cx="72" cy="116" r="26"/><circle cx="168" cy="116" r="26"/></g>`,
    [24, 56, 88, 120, 152, 184, 216].map((x, n) => `<circle cx="${x}" cy="${[116, 138, 154, 160, 154, 138, 116][n]}" r="15" fill="${b}"/>`).join('')
  ][i % 4];
  return `<svg viewBox="0 0 240 300" aria-hidden="true"><clipPath id="${id}"><path d="M120 6 234 116 120 232 6 116Z"/></clipPath><path d="M120 226 98 282 142 282Z" fill="${b}"/><g clip-path="url(#${id})"><rect width="240" height="300" fill="${a}"/>${pattern}</g><path d="M120 6V282M8 116Q120 18 232 116" stroke="#7a4a1e" stroke-width="4" fill="none"/></svg>`;
}
const stars = n => `<span class="stars" role="img" aria-label="${n} of 3 stars">${[1, 2, 3].map(x => `<i class="${x <= n ? 'on' : ''}">★</i>`).join('')}</span>`;

function drawSky() {
  $('#kites').innerHTML = TASKS.map((t, i) => {
    const m = mine(i);
    return `<li style="--up:${m.best / 100}" class="${m.stars ? 'won' : ''}"><button data-task="${i}" ${i === save.now ? 'aria-current="step"' : ''} aria-label="Task ${i + 1}: ${t.title}. ${m.stars ? `Won, ${m.stars} of 3 stars` : `Best match ${m.best}%`}" title="${t.title}"><span class="kite">${kite(i)}</span><b>${i + 1}</b></button></li>`;
  }).join('');
  const all = TASKS.map((t, i) => mine(i));
  $('#height').textContent = all.reduce((sum, m) => sum + m.best, 0) + ' m high';
  $('#won').textContent = all.filter(m => m.stars).length + ' of 10 kites won';
}

/* Editors: a see-through textarea above coloured text. */
const paint = {
  html: s => esc(s).replace(/(&lt;!--[\s\S]*?(?:--&gt;|$))|(&lt;[!/]?)([\w-]+)((?:[^&"]|"[^"]*"|&(?!gt;))*)(&gt;)?/g, (all, note, open, name, attrs, end = '') =>
    note ? `<i class="note">${note}</i>` : `<i class="mark">${open}</i><i class="tag">${name}</i>${attrs.replace(/([\w-]+)(=)("[^"]*"?)?/g, '<i class="prop">$1</i>$2<i class="text">$3</i>').replaceAll('undefined', '')}<i class="mark">${end}</i>`),
  css: s => esc(s).replace(/(\/\*[\s\S]*?(?:\*\/|$))|([^{}\n;]+)(?=\{)|([\w-]+)(\s*:)([^;}\n]*)/g, (all, note, selector, prop, colon, value) =>
    note ? `<i class="note">${note}</i>` : prop ? `<i class="prop">${prop}</i>${colon}<i class="text">${value}</i>` : `<i class="tag">${selector}</i>`)
};
const areas = {};
for (const kind of ['html', 'css']) {
  const box = $('#file-' + kind), name = kind === 'html' ? 'index.html' : 'style.css';
  box.innerHTML = `<h2><span>${name}</span><small></small></h2><div class="edit"><pre class="lines" aria-hidden="true"></pre><div class="paper"><pre aria-hidden="true"></pre><textarea aria-label="${name}" aria-describedby="keys" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off"></textarea></div></div>`;
  const area = areas[kind] = box.querySelector('textarea');
  area.addEventListener('input', e => { colour(kind); assist(kind, area, e); mine(save.now)[kind] = area.value; store(); clearTimeout(area.wait); area.wait = setTimeout(() => { showLive(); liveMatch(); }, 200); });
  area.addEventListener('scroll', () => { scrollCode(kind); closeHints(); });
  for (const leave of ['blur', 'pointerdown']) area.addEventListener(leave, closeHints);
  area.setAttribute('aria-autocomplete', 'list');
  area.setAttribute('aria-controls', 'suggestions');
  area.addEventListener('keydown', e => typing(e, area));
}
function colour(kind) {
  const box = $('#file-' + kind), value = areas[kind].value;
  box.querySelector('.paper pre').innerHTML = paint[kind](value) + '\n';
  box.querySelector('.lines').textContent = value.split('\n').map((x, i) => i + 1).join('\n');
  scrollCode(kind);
}
function scrollCode(kind) {
  const { scrollLeft: x, scrollTop: y } = areas[kind];
  $(`#file-${kind} .paper pre`).style.transform = `translate(${-x}px, ${-y}px)`;
  $(`#file-${kind} .lines`).style.transform = `translateY(${-y}px)`;
}
let leaving = false; // Esc, then Tab moves out of the editor, so keyboard users are not stuck.
function typing(e, area) {
  if (assistKey(e, area)) return;
  if (e.key === 'Escape') { leaving = true; return; }
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); check(); return; }
  if (!area.readOnly && !e.isComposing) {
    const before = area.value.slice(0, area.selectionStart);
    // insertText keeps Ctrl+Z working.
    if (e.key === 'Tab' && !e.shiftKey && !leaving) { e.preventDefault(); document.execCommand('insertText', false, '  '); }
    if (e.key === 'Enter') {
      e.preventDefault();
      const line = before.slice(before.lastIndexOf('\n') + 1);
      document.execCommand('insertText', false, '\n' + line.match(/^\s*/)[0] + (/\{\s*$/.test(line) ? '  ' : ''));
    }
  }
  if (e.key !== 'Shift') leaving = false;
}

/* Turn the two files into one page. kite.svg is built in, so it also works without a server. */
const KITE_FILE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 300" width="240" height="300"><path d="M120 226 98 282 142 282Z" fill="#e0246b"/><path d="M6 116 120 6 234 116Z" fill="#e0246b"/><path d="M6 116H234L120 232Z" fill="#ffc21a"/><path d="M120 6V282M8 116Q120 18 232 116" stroke="#7a4a1e" stroke-width="4" fill="none"/></svg>')}`;
function build(html, css, view) {
  const page = new DOMParser().parseFromString(html, 'text/html');
  // A photo has no mouse and no visited links, so a view marks those elements and the CSS looks for the mark.
  for (const state of ['hover', 'focus', 'visited']) {
    if (!view[state]) continue;
    css = css.replace(new RegExp(`:${state}(-visible)?(?![\\w-])`, 'g'), `[data-${state}]`);
    for (const el of page.querySelectorAll(view[state])) el.setAttribute('data-' + state, '');
  }
  const style = page.createElement('style');
  style.dataset.file = 'style.css';
  style.textContent = css.replace(/url\(\s*["']?(?:\.\/)?kite\.svg["']?\s*\)/g, `url("${KITE_FILE}")`);
  const link = page.querySelector('link[href="style.css"], link[href="./style.css"]');
  // A full page needs its own link tag, like a real one. A short piece of HTML gets the CSS for free.
  if (link) link.replaceWith(style); else if (!/<html/i.test(html)) page.head.append(style);
  for (const img of page.querySelectorAll('img')) if (/^(\.\/)?kite\.svg$/.test(img.getAttribute('src'))) img.setAttribute('src', KITE_FILE);
  // Nothing may load or start by itself: stills() puts a picture in place of every player.
  for (const el of page.querySelectorAll('video, audio, iframe')) { el.removeAttribute('autoplay'); el.setAttribute(el.localName === 'iframe' ? 'srcdoc' : 'preload', el.localName === 'iframe' ? '' : 'none'); }
  page.head.insertAdjacentHTML('afterbegin', '<base target="_blank"><style data-file="frame">html{' + ('scroll' in view ? 'scrollbar-width:none' : 'overflow:hidden') + '}</style>');
  return '<!DOCTYPE html>' + page.documentElement.outerHTML;
}
function put(frame, page) {
  const d = frame.contentDocument;
  d.open(); d.write(page); d.close();
  return d;
}
/* Players look different in every browser and cannot be photographed, so a drawing with the same size and style takes their place. */
const drawing = (w, h, inside) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="none">${inside}</svg>`)}`;
// Like in a browser: without the right address there is nothing to see, and without controls a video has no bar.
const nothing = (w, h, what) => `<rect width="${w}" height="${h}" fill="#8b97ab"/><text x="${w / 2}" y="${h / 2 + 5}" text-anchor="middle" font-family="Arial" font-size="14" fill="#fff">No ${what} here</text>`;
const VIDEO = '<path d="M0 0H168V126H0Z" fill="#3f8be0"/><path d="M36 10 58 32 36 58 14 32Z" fill="#ffc21a"/><path d="M14 32H58L36 58Z" fill="#e0246b"/><path d="M136 22 152 38 136 57 120 38Z" fill="#fff"/><path d="M36 58Q44 80 34 100M136 57Q128 80 138 100" fill="none" stroke="#fff"/><circle cx="84" cy="54" r="21" fill="#14213d"/><path d="M78 43V65L96 54Z" fill="#fff"/>';
const VIDEO_BAR = '<path d="M0 96H168V126H0Z" fill="#14213d"/><path d="M10 104V118L21 111Z" fill="#fff"/><text x="28" y="115" font-family="Arial" font-size="11" fill="#fff">0:00</text><path d="M58 109H140V113H58Z" fill="#8fa3c8"/><circle cx="60" cy="111" r="5" fill="#fff"/><path d="M148 108V105H151M157 105H160V108M160 114V117H157M151 117H148V114" fill="none" stroke="#fff" stroke-width="2"/>';
const YOUTUBE = '<path d="M0 0H168V126H0Z" fill="#1b1b1b"/><circle cx="17" cy="16" r="9" fill="#8fa3c8"/><text x="32" y="20" font-family="Arial" font-size="12" fill="#fff">YouTube video</text><rect x="58" y="44" width="52" height="37" rx="10" fill="#f00"/><path d="M78 53V72L94 62.5Z" fill="#fff"/><path d="M0 122H168V126H0Z" fill="#6b6b6b"/><path d="M0 122H40V126H0Z" fill="#f00"/><text x="8" y="115" font-family="Arial" font-size="11" fill="#fff">0:00</text>';
const SOUND = '<rect width="352" height="48" rx="24" fill="#fff"/><path d="M20 15V33L35 24Z" fill="#14213d"/><text x="46" y="29" font-family="Arial" font-size="14" fill="#14213d">0:00</text><path d="M88 22H290V26H88Z" fill="#8fa3c8"/><circle cx="90" cy="24" r="6" fill="#14213d"/><path d="M308 20H314L322 13V35L314 28H308Z" fill="#14213d"/>';
const STILLS = {
  video: (el, src) => drawing(168, 126, /(^|\/)kites\.mp4$/.test(src) ? VIDEO + (el.controls ? VIDEO_BAR : '') : nothing(168, 126, 'video')),
  iframe: (el, src) => drawing(168, 126, /youtube(-nocookie)?\.com\/embed\/\w/.test(src) ? YOUTUBE : nothing(168, 126, 'page')),
  audio: (el, src) => drawing(352, 48, /(^|\/)wind\.mp3$/.test(src) ? SOUND : nothing(352, 48, 'sound'))
};
function stills(d) {
  for (const el of d.querySelectorAll('video, audio, iframe')) {
    const style = getComputedStyle(el), img = d.createElement('img');
    for (const prop of style) img.style.setProperty(prop, style.getPropertyValue(prop));
    img.style.objectFit = 'fill';
    img.src = STILLS[el.localName](el, (el.getAttribute('src') ?? el.querySelector('source')?.getAttribute('src') ?? '').trim());
    el.replaceWith(img);
  }
}
const code = () => [areas.html.value, areas.css.value];
function showLive() {
  const view = viewsOf(task())[seen], d = put($('#live'), build(...code(), view));
  stills(d);
  d.defaultView.scrollTo(0, view.scroll ?? 0);
}

/* snapdom takes the photo in a hidden frame with the size of the view. */
let studio;
function newStudio({ w, h }) {
  // A new frame each time: snapdom remembers styles per document and misses a new :has() rule in an old one.
  studio?.remove();
  studio = Object.assign(document.createElement('iframe'), { width: w, height: h, className: 'studio', tabIndex: -1, title: 'Camera' });
  studio.setAttribute('sandbox', 'allow-same-origin');
  studio.setAttribute('aria-hidden', 'true');
  document.body.append(studio);
  return studio;
}
let queue = Promise.resolve();
// `read` looks at the page before the players become drawings and the next photo replaces it.
const snap = (html, css, view, read) => queue = queue.catch(() => {}).then(async () => {
  const { w, h } = view, d = put(newStudio(view), build(html, css, view));
  const ready = () => Promise.all([...d.images].map(i => i.decode().catch(() => {})));
  await ready();
  const found = read?.(d);
  stills(d);
  await ready();
  d.defaultView.scrollTo(0, view.scroll ?? 0);
  const photo = await snapdom.toCanvas(d.documentElement, { scale: 1, dpr: 1, embedFonts: false, cache: 'disabled' });
  const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const pen = canvas.getContext('2d', { willReadFrequently: true });
  // The body colour fills the whole window in a browser, so fill it here too.
  for (const colour of ['white', getComputedStyle(d.body).backgroundColor, getComputedStyle(d.documentElement).backgroundColor]) { pen.fillStyle = colour; pen.fillRect(0, 0, w, h); }
  pen.drawImage(photo, 0, -d.defaultView.scrollY); // The photo always shows the whole page.
  return { url: canvas.toDataURL(), dots: pen.getImageData(0, 0, w, h).data, read: found };
});
function wrongDots(a, b) {
  let n = 0;
  for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 48) n++;
  return n / a.length; // A big screen counts as much as a small one.
}
/* Small steps: every tag, text and CSS line that the starter does not have yet. */
const ownText = el => [...el.childNodes].filter(x => x.nodeType === 3).map(x => x.data.replace(/\s+/g, ' ').trim()).join(' ').trim();
function listSteps(d) {
  const steps = [], place = el => ({ tag: el.localName, n: [...d.getElementsByTagName(el.localName)].indexOf(el) });
  const addStyle = (el, style, name) => {
    for (const prop of style) {
      // One margin or border line sets many properties, but it is one step.
      const line = prop.includes('radius') ? 'radius' : prop.match(/^(margin|padding|border)/)?.[0] ?? prop;
      steps.push({ ...place(el), group: name + line, prop, value: getComputedStyle(el).getPropertyValue(prop) });
    }
  };
  for (const el of d.body.querySelectorAll('*')) {
    const { tag, n } = place(el);
    steps.push({ tag, n, group: `tag ${tag} ${n}` });
    if (ownText(el)) steps.push({ tag, n, group: `text ${tag} ${n}`, text: ownText(el) });
    addStyle(el, el.style, `inline ${tag} ${n} `);
  }
  // Rules inside @media count only on the screens where they work.
  const open = rule => rule.media ? d.defaultView.matchMedia(rule.media.mediaText).matches ? [...rule.cssRules] : [] : [rule];
  [...d.styleSheets].flatMap(sheet => [...sheet.cssRules]).forEach((top, i) => open(top).forEach((rule, n) => {
    if (rule.selectorText) for (const el of d.querySelectorAll(rule.selectorText)) addStyle(el, rule.style, `rule ${i} ${n} `);
  }));
  return steps;
}
const find = (d, step) => d.getElementsByTagName(step.tag)[step.n];
function isDone(d, step) {
  const el = find(d, step);
  return !!el && (step.prop ? getComputedStyle(el).getPropertyValue(step.prop) === step.value : step.text ? ownText(el) === step.text : true);
}
function shareDone(done, passed) {
  const groups = {};
  for (const [group, yes] of done) (groups[group] ??= []).push(yes);
  const parts = [...Object.values(groups).map(g => g.filter(Boolean).length / g.length), ...passed.map(Number)];
  return parts.reduce((sum, x) => sum + x, 0) / parts.length;
}

const goals = [];
const goal = i => goals[i] ??= Promise.all(viewsOf(TASKS[i]).map(async view => {
  const { html, css } = TASKS[i], doneHtml = html.done ?? html.start, target = await snap(doneHtml, css.done ?? css.start, view, listSteps);
  const blank = await snap(html.start, css.start, view, d => target.read.map(step => [!!find(d, step), isDone(d, step)]));
  const unstyled = await snap(doneHtml, css.start, view, d => target.read.map(step => isDone(d, step)));
  // Leave out what the starter gives for free.
  const steps = target.read.filter((step, n) => { const [there, done] = blank.read[n]; return !done && (there || !(step.prop && unstyled.read[n])); });
  return { ...target, steps, far: wrongDots(blank.dots, target.dots) };
}));

/* The untouched starter is 0%, the same picture is 100%. Correct steps give up to 85%, so only the picture can win.
   While something on the must-have list is missing, the match stays below the winning mark. */
async function measure(i, html, css) {
  const target = await goal(i), plain = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const shots = await Promise.all(viewsOf(TASKS[i]).map((view, n) => snap(html, css, view, d => ({
    // A check looks at the first view, or at the view with the number behind it.
    passed: TASKS[i].checks.map(([, test, on = 0]) => { try { return on !== n || !!test(d, plain); } catch { return false; } }),
    done: target[n].steps.map(step => [step.group, isDone(d, step)])
  }))));
  const passed = TASKS[i].checks.map((x, n) => shots.every(s => s.read.passed[n])), share = shareDone(shots.flatMap(s => s.read.done), passed);
  const wrong = shots.map((s, n) => wrongDots(s.dots, target[n].dots)), sum = list => list.reduce((a, b) => a + b, 0);
  const score = (bad, far) => bad ? Math.max(0, Math.min(99, Math.floor(100 - bad / far * 100))) : 100;
  const picture = score(sum(wrong), sum(target.map(t => t.far))), pictures = wrong.map((bad, n) => score(bad, target[n].far));
  const match = Math.max(picture, Math.floor(share * 85));
  return { plain, passed, picture, pictures, match: passed.every(Boolean) ? match : Math.min(match, PASS - 1) };
}

/* While typing: show the match, but win only with the button. */
let turn = 0; // A newer change, check or task makes an older result useless.
async function liveMatch() {
  const mineTurn = ++turn, i = save.now;
  try {
    const { match, picture, pictures, passed } = await measure(i, ...code());
    if (mineTurn !== turn) return;
    tickViews(pictures);
    const left = passed.filter(x => !x).length, { best, stars } = mine(i);
    document.querySelectorAll('.checks li').forEach((li, n) => li.className = passed[n] ? 'yes' : '');
    showMatch(match, picture >= PASS && left ? `The picture matches. Must-have list: ${left} left.` : match < PASS ? `${PASS}% wins the kite.${best ? ` Your best: ${best}%.` : ''}` : stars ? 'This kite is yours.' : 'Ready to win. Press Check my match.');
  } catch (error) { console.error(error); }
}
let busy = false;
async function check() {
  if (busy) return;
  busy = true;
  turn++;
  for (const area of Object.values(areas)) clearTimeout(area.wait); // A waiting live match would write over the advice.
  $('#check').disabled = true;
  const i = save.now, t = task(), m = mine(i), [html, css] = code();
  try {
    const { match, picture, pictures, passed, plain } = await measure(i, html, css);
    if (i !== save.now) return;
    tickViews(pictures);
    const done = match >= PASS && passed.every(Boolean), first = done && !m.stars;
    m.best = Math.max(m.best, match);
    if (done) m.stars = Math.max(m.stars, m.hints > t.hints.length ? 1 : match === 100 ? 3 : match >= 95 ? 2 : 1);
    store();
    drawSky();
    document.querySelectorAll('.checks li').forEach((li, n) => li.className = passed[n] ? 'yes' : 'no');
    showMatch(match, advice(match, picture, pictures, passed, plain));
    if (first) win(match);
  } catch (error) {
    console.error(error);
    showMatch(0, 'The photo did not work. Press the button again.');
  } finally {
    busy = false;
    $('#check').disabled = false;
  }
}
function advice(match, picture, pictures, passed, css) {
  if ((css.match(/\{/g) || []).length !== (css.match(/\}/g) || []).length) return 'A curly brace is missing in your CSS. Every { needs a }.';
  const left = passed.filter(x => !x).length;
  if (picture >= PASS && left) return `The picture matches. Now finish the must-have list: ${left} left.`;
  if (match === 100) return 'Perfect. Every dot is the same.';
  if (match >= PASS) return 'You did it. Open Difference to find the last small change.';
  const other = pictures.findIndex(p => p < PASS);
  if (pictures[seen] >= PASS && other >= 0) return `This one matches. Now open ${viewsOf(task())[other].name} above the target.`;
  if (match === 0) return 'Nothing matches yet. Start with the biggest part of the picture.';
  return `${PASS}% wins the kite. Open Difference: black is right, colour is wrong.`;
}
function showMatch(match, text) {
  $('#fill').style.width = (match ?? 0) + '%';
  $('#fill').classList.toggle('good', match >= PASS);
  $('#now').textContent = (match ?? 0) + '%';
  $('#now').classList.toggle('good', match >= PASS);
  if ($('#message').textContent !== text) $('#message').textContent = text; // Screen readers repeat every change.
}

function win(match) {
  const i = save.now, next = TASKS.findIndex((t, n) => !mine((i + 1 + n) % 10).stars), all = next < 0;
  $('#win').innerHTML = `<div class="prize">${kite(i, 'w')}</div>
    <h2 id="win-title">${all ? 'All ten kites are flying!' : `Kite ${i + 1} is yours!`}</h2>
    ${stars(mine(i).stars)}
    <p>${all ? MODULE.end : match === 100 ? 'A perfect match.' : `${match}% match. Reach 100% for three stars.`}</p>
    <form method="dialog">${all ? '<button class="main">Look at my sky</button>' : `<button class="main" value="${(i + 1 + next) % 10}">Next task</button><button class="quiet">Stay here</button>`}</form>`;
  $('#win').returnValue = '';
  $('#win').showModal();
}
$('#win').addEventListener('close', e => { if (e.target.returnValue) openTask(+e.target.returnValue); });

/* The task sheet */
function drawBrief() {
  const t = task(), m = mine(save.now), total = t.hints.length, answer = m.hints > total;
  const files = [['index.html', t.html], ['style.css', t.css]].filter(([, f]) => f.done);
  $('#brief').innerHTML = `<h2>${save.now + 1}. ${t.title}</h2>
    ${m.stars ? stars(m.stars) : ''}
    ${t.say.map(s => `<p>${rich(s)}</p>`).join('')}
    ${t.tree ? `<pre class="tree">${t.tree}</pre>` : ''}
    <h3>Must have</h3>
    <ul class="checks">${t.checks.map(([label]) => `<li><span>${rich(label)}</span></li>`).join('')}</ul>
    <h3>Use these</h3>
    <ul class="values">${t.values.map(([v, what]) => `<li${v.length > 24 ? ' class="long"' : ''}><button data-copy="${esc(v).replace(/"/g, '&quot;')}" title="Copy">${/^(#\w{6}|white)$/.test(v) ? `<i style="background:${v}"></i>` : ''}<code>${esc(v)}</code></button><span>${rich(what)}</span></li>`).join('')}</ul>
    <h3>Need help?</h3>
    ${m.hints ? `<ol class="hints">${t.hints.slice(0, m.hints).map(h => `<li>${rich(h)}</li>`).join('')}</ol>` : ''}
    ${answer ? files.map(([name, f]) => `<p><b>${name}</b></p><pre class="answer">${esc(f.done)}</pre>`).join('') : `<button class="quiet" id="hint">${m.hints < total ? `Show hint ${m.hints + 1} of ${total}` : 'Show the answer'}</button>${m.hints === total && !m.stars ? '<p class="small">With the answer open, this kite gives one star.</p>' : ''}`}
    <p class="small" id="keys">While you type, a list helps you. Choose with the arrow keys, then press Enter. Tab adds space. Press Esc, then Tab, to leave it. Ctrl + Enter checks your match.</p>`;
}
$('#brief').addEventListener('click', async e => {
  if (e.target.id === 'hint') { mine(save.now).hints++; store(); drawBrief(); ($('#hint') || $('#brief')).focus(); }
  const copy = e.target.closest('[data-copy]');
  if (!copy) return;
  const text = copy.querySelector('code'), value = copy.dataset.copy;
  try { await navigator.clipboard.writeText(value); text.textContent = 'Copied'; setTimeout(() => text.textContent = value, 900); }
  catch { getSelection().selectAllChildren(text); }
});

function fill(kind, value) {
  const f = task()[kind], area = areas[kind];
  area.value = f.ready ? f.start : value ?? f.start;
  area.readOnly = !!f.ready;
  area.scrollTop = area.scrollLeft = 0;
  $('#file-' + kind).classList.toggle('ready', !!f.ready);
  $(`#file-${kind} small`).textContent = f.ready ? 'Ready. Only read it.' : 'Write here';
  colour(kind);
}
async function openTask(i) {
  closeHints();
  save.now = i;
  store();
  const m = mine(i);
  drawSky(); drawBrief(); drawViews();
  fill('html', m.html); fill('css', m.css);
  seen = 0;
  showView();
  look('live');
  showMatch(null, 'Write your code and watch your match grow.');
  $('#brief').scrollTop = 0;
  $('#kites [aria-current]').scrollIntoView({ block: 'nearest', inline: 'center' });
  try {
    await goal(i);
    if (i === save.now) liveMatch();
  } catch (error) { console.error(error); goals[i] = undefined; showMatch(null, 'The target picture did not load. Refresh the page.'); }
}

/* Buttons above the target when a task has more than one view */
const viewBox = Object.assign(document.createElement('span'), { id: 'views', className: 'modes' });
viewBox.setAttribute('role', 'group');
viewBox.setAttribute('aria-label', 'Which view');
$('#target').closest('figure').querySelector('figcaption').append(viewBox);
function drawViews() {
  const views = viewsOf(task());
  viewBox.hidden = views.length < 2;
  viewBox.innerHTML = viewBox.hidden ? '' : views.map((v, n) => `<button data-view="${n}">${v.name}</button>`).join('');
}
function tickViews(pictures) {
  for (const b of viewBox.children) { const yes = pictures[b.dataset.view] >= PASS; b.classList.toggle('yes', yes); b.title = yes ? 'Matches' : 'Does not match yet'; }
}
async function showView() {
  const i = save.now, n = seen, { w, h } = viewsOf(task())[n];
  for (const b of viewBox.children) b.setAttribute('aria-pressed', +b.dataset.view === n);
  $('.pictures').style.setProperty('--w', w);
  $('.pictures').style.setProperty('--h', h);
  $('#target').removeAttribute('src');
  $('#over').removeAttribute('src');
  showLive();
  const target = await goal(i).catch(() => {}); // openTask reports the error.
  if (target && i === save.now && n === seen) $('#target').src = $('#over').src = target[n].url;
}
viewBox.addEventListener('click', e => { if (e.target.dataset.view) { seen = +e.target.dataset.view; showView(); } });

function look(mode) {
  $('#mine').dataset.mode = mode;
  document.querySelectorAll('[data-mode][aria-pressed]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === mode));
}
$('.modes').addEventListener('click', e => e.target.dataset.mode && look(e.target.dataset.mode));
$('#slide').addEventListener('input', e => $('#mine').style.setProperty('--cut', e.target.value + '%'));
$('#kites').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { openTask(+b.dataset.task); $('#kites [aria-current]').focus({ preventScroll: true }); } });
$('#check').addEventListener('click', check);
$('#again').addEventListener('click', e => {
  // Two clicks, so one wrong click does not delete a student's code.
  if (!e.target.dataset.sure) {
    e.target.dataset.sure = 1; e.target.textContent = 'Delete my code?';
    setTimeout(() => { delete e.target.dataset.sure; e.target.textContent = 'Start again'; }, 3000);
    return;
  }
  delete mine(save.now).html; delete mine(save.now).css;
  openTask(save.now);
});
new ResizeObserver(([e]) => $('#mine').style.setProperty('--box', e.contentRect.width)).observe($('#mine'));

/* Resizable panels. The sizes are saved with the rest. CSS keeps them inside safe limits. */
const panels = save.panels ??= {};
const sizeOf = { brief: () => $('#brief').offsetWidth, pics: () => $('.pictures').offsetWidth - 2 /* its padding */, files: () => $('#file-html').offsetHeight };
function layout() {
  const table = $('main').style, { brief, pics, files } = panels;
  const set = (name, value) => value ? table.setProperty(name, value) : table.removeProperty(name);
  set('--brief', brief && brief + 'px');
  set('--pics', pics && pics + 'px');
  set('--top', files && files + 'fr');
  set('--bottom', files && 1 - files + 'fr');
}
function resize(key, size) {
  panels[key] = key === 'files' ? Math.min(0.9, Math.max(0.1, size / (sizeOf.files() + $('#file-css').offsetHeight))) : Math.max(1, size);
  layout();
  if (key !== 'files') panels[key] = sizeOf[key]();
}
for (const bar of document.querySelectorAll('.split')) {
  const key = bar.dataset.split, side = key === 'files' ? 'clientY' : 'clientX', sign = key === 'pics' ? -1 : 1;
  bar.addEventListener('pointerdown', e => {
    if (e.button) return;
    e.preventDefault();
    bar.focus({ focusVisible: false });
    bar.setPointerCapture(e.pointerId); // The preview frame would swallow the mouse without this.
    const from = e[side], size = sizeOf[key]();
    bar.onpointermove = move => resize(key, size + (move[side] - from) * sign);
  });
  bar.addEventListener('lostpointercapture', () => { bar.onpointermove = null; store(); });
  bar.addEventListener('dblclick', () => { delete panels[key]; layout(); store(); });
  bar.addEventListener('keydown', e => {
    const step = (key === 'files' ? { ArrowUp: -20, ArrowDown: 20 } : { ArrowLeft: -20, ArrowRight: 20 })[e.key];
    if (!step) return;
    e.preventDefault();
    resize(key, sizeOf[key]() + step * sign);
    store();
  });
}
layout();

openTask(save.now);
