// Students' own changes: kept in localStorage and put back on the page after a reload.
// Shape: { hero: { "0.1": { tag: "p", text: { 0: "New words" }, css: { color: "red" }, off: ["margin"] } } }
// "0.1" is the way to the element: first child, then its second child.

// Reads "color: red; margin: 0;" and tells the good lines from the bad ones.
// A pasted whole rule also works: "h1 {" and "}" are skipped.
function readCss(text, supports) {
  const good = {}, bad = [];
  for (const line of text.replace(/[^{};]*\{|\}/g, '').split(';').map(l => l.trim()).filter(Boolean)) {
    const cut = line.indexOf(':'), name = line.slice(0, cut).trim().toLowerCase(), value = line.slice(cut + 1).trim();
    if (cut > 0 && value && supports(name, value.replace(/\s*!important$/i, ''))) good[name] = value;
    else bad.push(line);
  }
  return { good, bad };
}

// Keeps only what differs from the site's own CSS, so the rest still adapts to the screen size.
function cssChanges(site, mine) {
  return {
    css: Object.fromEntries(Object.entries(mine).filter(([name, value]) => site[name] !== value)),
    off: Object.keys(site).filter(name => !(name in mine))
  };
}

const Edits = typeof document === 'undefined' ? null : (() => {
  const KEY = 'web-postmortem-edits';
  let all = {};
  try { all = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* storage blocked or damaged: start empty */ }

  const firstState = new WeakMap(); // element -> its text and style before any change
  function remember(e) {
    if (!firstState.has(e)) {
      const nodes = [...e.childNodes].filter(n => n.nodeType === 3 && n.data.trim());
      firstState.set(e, { nodes, words: nodes.map(n => n.data), style: e.getAttribute('style') || '' });
    }
    return firstState.get(e);
  }

  const rootOf = section => document.querySelector(`[data-pm="${section}"]`);
  function pathOf(root, e) {
    const steps = [];
    for (; e !== root; e = e.parentElement) steps.unshift([...e.parentElement.children].indexOf(e));
    return steps.join('.');
  }
  const find = (root, path) => path === '' ? root : path.split('.').reduce((e, i) => e?.children[i], root);

  function paint(e, edit = {}) {
    const { nodes, words, style } = remember(e);
    nodes.forEach((n, i) => {
      const mine = edit.text?.[i];
      n.data = mine === undefined ? words[i] : words[i].match(/^\s*/)[0] + mine + words[i].match(/\s*$/)[0];
    });
    e.style.cssText = style;
    (edit.off || []).forEach(name => e.style.setProperty(name, 'revert'));
    Object.entries(edit.css || {}).forEach(([name, value]) => {
      const strong = /\s*!important$/i;
      e.style.setProperty(name, value.replace(strong, ''), strong.test(value) ? 'important' : '');
    });
    if (!e.getAttribute('style')) e.removeAttribute('style');
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(all)); return true; } catch { return false; }
  }

  for (const section in all) {
    const root = rootOf(section);
    for (const path in all[section]) {
      const e = root && find(root, path);
      if (e && e.localName === all[section][path].tag) paint(e, all[section][path]); // skipped when index.html has changed since
    }
  }

  return {
    remember,
    get: (section, e) => all[section]?.[pathOf(rootOf(section), e)] || {},
    count: section => Object.keys(all[section] || {}).length,
    // Returns false when the browser cannot store it.
    set(section, e, edit) {
      const path = pathOf(rootOf(section), e);
      const empty = ![edit.text, edit.css, edit.off].some(part => part && Object.keys(part).length);
      all[section] ??= {};
      if (empty) delete all[section][path]; else all[section][path] = { tag: e.localName, ...edit };
      if (!Object.keys(all[section]).length) delete all[section];
      paint(e, edit);
      return save();
    },
    reset(section) {
      const root = rootOf(section);
      Object.keys(all[section] || {}).map(path => find(root, path)).forEach(e => e && paint(e));
      delete all[section];
      return save();
    }
  };
})();
