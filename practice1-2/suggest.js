/* Help while typing: closes tags and suggests tags, attributes, CSS properties and values.
   app.js calls assist() after every change, assistKey() before every key, and closeHints(). */
const VOID = ['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'];
const words = s => s.split(' ');
// The most used words come first, because the first one is chosen with Enter.
const TAG_LIST = words('div p h1 h2 h3 h4 header a button img ul li section span nav main footer form label input article aside strong em mark br hr ol b i small video audio iframe source select option textarea figure figcaption address blockquote table tr td th link style title head body html meta');
const ATTR_LIST = {
  all: words('class id style title'),
  a: words('href target'), img: words('src alt width height'), video: words('src controls width height poster muted loop'), audio: words('src controls loop'),
  iframe: words('src title width height'), source: words('src type'), input: words('type id name placeholder required value checked'), label: words('for'),
  textarea: words('id name placeholder rows required'), select: words('id name required'), option: words('value selected'), button: words('type'), form: words('action method'),
  link: words('rel href'), meta: words('name content charset'), html: words('lang')
};
const NO_VALUE = words('controls muted loop required checked selected');
const TYPES = { input: words('text email radio checkbox submit password number date tel'), button: words('submit button reset') };
const PROP_LIST = words('color background-color display padding margin width height border border-radius font-size font-family font-weight font-style text-align text-decoration line-height gap justify-content align-items flex-direction flex-wrap flex box-shadow background background-image background-size background-position background-repeat list-style max-width min-height min-width max-height box-sizing position top right bottom left visibility opacity overflow margin-top margin-right margin-bottom margin-left padding-top padding-right padding-bottom padding-left border-top border-right border-bottom border-left font text-transform text-indent letter-spacing vertical-align object-fit cursor transition transform z-index align-self order grid-template-columns grid-template-rows grid-column grid-row outline');
const COLOUR = words('white black transparent'), LINE = words('none solid dashed dotted'), SIDE = words('center flex-start flex-end space-between space-around space-evenly');
const VALUE_LIST = {
  color: COLOUR, 'background-color': COLOUR, display: words('flex block inline-block inline none grid'), 'justify-content': SIDE, 'align-items': words('center flex-start flex-end stretch'),
  'flex-direction': words('row column row-reverse column-reverse'), 'flex-wrap': words('wrap nowrap'), 'text-align': words('center left right'), 'text-decoration': words('none underline'),
  'font-weight': words('bold normal'), 'font-style': words('italic normal'), 'font-family': ['Arial, sans-serif', 'Georgia, serif'], 'list-style': words('none disc'), border: LINE, 'border-top': LINE,
  'border-right': LINE, 'border-bottom': LINE, 'border-left': LINE, 'box-sizing': words('border-box content-box'), position: words('relative absolute fixed sticky static'), visibility: words('hidden visible'),
  overflow: words('hidden auto scroll visible'), 'background-repeat': words('no-repeat repeat'), 'background-position': words('center right bottom left top'), 'background-size': words('cover contain'),
  'object-fit': words('cover contain'), cursor: words('pointer default'), 'text-transform': words('uppercase lowercase capitalize'), margin: words('auto'), width: words('auto'), height: words('auto'), outline: LINE,
  'grid-template-columns': ['repeat(3, 1fr)', '1fr'], 'grid-column': ['span 2']
};

const noNotes = s => s.replace(/<!--[\s\S]*?(-->|$)/g, '');
function tagsOf(s) { // Opening and closing tags in order, without tags that never close.
  return [...noNotes(s).matchAll(/<(\/?)([a-z][\w-]*)(?:[^<>"]|"[^"]*")*>/gi)].map(m => ({ close: !!m[1], name: m[2].toLowerCase() })).filter(t => !VOID.includes(t.name));
}
function openTag(before) { // The last tag that still waits for its end.
  const open = [];
  for (const t of tagsOf(before)) if (!t.close) open.push(t.name); else if (open.includes(t.name)) open.length = open.lastIndexOf(t.name);
  return open.at(-1);
}

/* What fits here? Gives the typed part of the word and the possible words. */
function suggest(kind, before) {
  const last = re => before.match(re);
  if (kind === 'html') {
    const css = before.toLowerCase().lastIndexOf('<style');
    if (css > before.toLowerCase().lastIndexOf('</style') && before.indexOf('>', css) > 0) return suggest('css', before.slice(before.indexOf('>', css) + 1));
    if (before.lastIndexOf('<!--') > before.lastIndexOf('-->')) return;
    let m;
    if (m = last(/<\/([\w-]*)$/)) { const name = openTag(before.slice(0, m.index)); return name && { word: m[1], list: [name], end: '>' }; }
    if (m = last(/<([a-z][\w-]*)?$/i)) return { word: m[1] ?? '', list: TAG_LIST };
    if (!(m = last(/<([a-z][\w-]*)(\s(?:[^<>"]|"[^"]*")*)$/i))) {
      m = last(/<([a-z][\w-]*)\s(?:[^<>"]|"[^"]*")*\btype="([\w-]*)$/i);
      return m && TYPES[m[1].toLowerCase()] && { word: m[2], list: TYPES[m[1].toLowerCase()], value: true };
    }
    const word = m[2].match(/(?:^|\s)([\w-]*)$/)?.[1];
    if (word === undefined) return;
    const used = [...m[2].slice(0, m[2].length - word.length).matchAll(/([\w-]+)(?:="[^"]*")?/g)].map(x => x[1]);
    return { word, list: [...ATTR_LIST[m[1].toLowerCase()] ?? [], ...ATTR_LIST.all].filter((x, i, all) => !used.includes(x) && all.indexOf(x) === i), attr: true };
  }
  const plain = before.replace(/\/\*[\s\S]*?(\*\/|$)/g, '');
  if (plain.lastIndexOf('{') <= plain.lastIndexOf('}')) return;
  if (/@(media|supports)[^{}]*$/.test(plain.slice(0, plain.lastIndexOf('{')))) return; // Here comes a selector, not a property.
  const line = plain.slice(Math.max(plain.lastIndexOf('{'), plain.lastIndexOf(';')) + 1), colon = line.indexOf(':');
  if (colon < 0) { const word = line.match(/^\s*([a-z-]+)$/i)?.[1]; return word && { word, list: PROP_LIST, prop: true }; }
  const word = line.slice(colon + 1).match(/(?:^|\s)([a-z-]*)$/i)?.[1];
  return word === undefined ? undefined : { word, list: VALUE_LIST[line.slice(0, colon).trim()] ?? [], value: true };
}

const hints = Object.assign(document.createElement('ul'), { id: 'suggestions', className: 'suggestions', hidden: true });
hints.setAttribute('role', 'listbox');
hints.setAttribute('aria-label', 'Suggestions');
document.body.append(hints);
let offer = null; // { area, kind, word, items, at, ... } while the list is open
function closeHints() {
  offer?.area.removeAttribute('aria-activedescendant');
  offer = null;
  hints.hidden = true;
}
function choose(at) {
  offer.at = at;
  [...hints.children].forEach((li, i) => li.setAttribute('aria-selected', i === at));
  if (at >= 0) { offer.area.setAttribute('aria-activedescendant', 'suggestion-' + at); hints.children[at].scrollIntoView({ block: 'nearest' }); }
}
function openHints(kind, area) {
  closeHints();
  const before = area.value.slice(0, area.selectionStart), found = suggest(kind, before);
  if (!found || /^[\w-]/.test(area.value.slice(area.selectionStart))) return;
  const items = found.list.filter(x => x.toLowerCase().startsWith(found.word.toLowerCase()));
  if (!items.length || (found.value && items.includes(found.word))) return;
  offer = { ...found, area, kind, items };
  hints.replaceChildren(...items.map((x, i) => Object.assign(document.createElement('li'), { id: 'suggestion-' + i, textContent: x + (found.end ?? ''), role: 'option' })));
  hints.hidden = false;
  // Nothing is chosen before the first letter, so Enter and Tab still do their normal work.
  choose(found.word ? 0 : -1);
  const style = getComputedStyle(area), pen = openHints.pen ??= document.createElement('canvas').getContext('2d'), box = area.getBoundingClientRect();
  pen.font = style.font;
  const lines = before.split('\n'), row = parseFloat(style.lineHeight);
  const x = box.left + parseFloat(style.paddingLeft) - area.scrollLeft + pen.measureText(lines.at(-1).slice(0, lines.at(-1).length - found.word.length)).width;
  const y = box.top + parseFloat(style.paddingTop) - area.scrollTop + lines.length * row;
  hints.style.left = Math.max(4, Math.min(x, innerWidth - hints.offsetWidth - 4)) + 'px';
  hints.style.top = (y + hints.offsetHeight > innerHeight ? y - row - hints.offsetHeight : y) + 'px';
}

// insertText keeps Ctrl+Z working. `back` moves the cursor left after it.
let helping = false;
function write(area, text, back = 0, erase = 0) {
  helping = true;
  area.setSelectionRange(area.selectionStart - erase, area.selectionEnd);
  document.execCommand('insertText', false, text);
  if (back) area.setSelectionRange(area.selectionStart - back, area.selectionStart - back);
  helping = false;
}
// Someone who types the end tag by hand should not get it twice.
function dropDouble(area) {
  const at = area.selectionStart, end = area.value.slice(0, at).match(/<\/[\w-]+>$/)?.[0], all = tagsOf(area.value);
  if (!end || !area.value.startsWith(end, at) || all.filter(t => t.close).length <= all.filter(t => !t.close).length) return;
  area.setSelectionRange(at, at + end.length);
  helping = true;
  document.execCommand('delete');
  helping = false;
}
function take(at) {
  const { area, kind, word, items, prop, attr, end = '' } = offer, item = items[at], rest = area.value.slice(area.selectionStart).split('\n')[0];
  closeHints();
  if (prop) { const done = /^\s*[:;]/.test(rest); write(area, item + (done ? '' : ': ;'), done ? 0 : 1, word.length); }
  else if (attr && !NO_VALUE.includes(item)) write(area, item + '=""', 1, word.length);
  else write(area, item + end, 0, word.length);
  if (end) dropDouble(area);
  if (prop || attr) openHints(kind, area);
}
hints.addEventListener('pointerdown', e => {
  e.preventDefault(); // The cursor stays in the editor.
  const at = [...hints.children].indexOf(e.target.closest('li'));
  if (at >= 0) take(at);
});

function assist(kind, area, e) {
  if (helping) return;
  const typed = /^insert(Composition)?Text$/.test(e.inputType);
  if (!typed && !(offer && e.inputType === 'deleteContentBackward')) return closeHints();
  const before = area.value.slice(0, area.selectionStart);
  if (kind === 'html' && e.data === '>') {
    dropDouble(area);
    const name = noNotes(before).match(/<([a-z][\w-]*)(?:\s(?:[^<>"]|"[^"]*")*)?>$/i)?.[1], all = tagsOf(area.value);
    // When a tag is only renamed, its old end is still there. Then nothing is missing.
    if (name && !before.endsWith('/>') && !VOID.includes(name.toLowerCase()) && all.filter(t => !t.close).length > all.filter(t => t.close).length) write(area, `</${name}>`, name.length + 3);
  }
  openHints(kind, area);
}
/* Returns true when the key is used up. */
function assistKey(e, area) {
  if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey || area.readOnly) return false;
  const used = () => { e.preventDefault(); return true; };
  if (offer) {
    const { at, items } = offer, n = items.length;
    if (e.key === 'ArrowDown') { choose((at + 1) % n); return used(); }
    if (e.key === 'ArrowUp') { choose(at < 1 ? n - 1 : at - 1); return used(); }
    if (e.key === 'Escape') { closeHints(); return used(); }
    if ((e.key === 'Enter' || (e.key === 'Tab' && !e.shiftKey)) && at >= 0) { take(at); return used(); }
    if (/^(Arrow|Home|End|Page|Enter|Tab)/.test(e.key)) closeHints();
  }
  if (area.selectionStart !== area.selectionEnd) return false;
  const at = area.selectionStart, before = area.value.slice(0, at), after = area.value.slice(at);
  const step = () => area.setSelectionRange(at + 1, at + 1);
  // Type over the ; or " that is already there.
  if (e.key === ';' && after[0] === ';' || e.key === '"' && after[0] === '"' && /<[a-z][\w-]*\s(?:[^<>"]|"[^"]*")*"[^"]*$/i.test(before)) { step(); closeHints(); return used(); }
  if (e.key === 'Enter') {
    if (/^;[ ]*(\n|$)/.test(after) && /:\s*\S[^\n]*$/.test(before)) step(); // The new line comes after the ;
    else if (/<[a-z][^<>]*>$/i.test(before) && after.startsWith('</')) {
      const space = before.slice(before.lastIndexOf('\n') + 1).match(/^\s*/)[0];
      write(area, `\n${space}  \n${space}`, space.length + 1);
      return used();
    }
  }
  return false;
}
