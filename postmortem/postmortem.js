// The postmortem tool: right-click a section, pull it apart, read how it was made.
(() => {
  if (new URLSearchParams(location.search).has('plain')) return; // used by the screen-width lab

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const TABS = { inside: 'Inside', tags: 'Tags', css: 'CSS', lessons: 'Lessons', edit: 'Try it', prompt: 'AI prompt' };
  // How the model stands on the table for each tab: gap between layers, tilt x, tilt y
  const POSE = { inside: [72, 14, -34], tags: [95, 20, -38], css: [0, 0, 0], lessons: [24, 10, -20], edit: [0, 0, 0], lab: [0, 0, 0], prompt: [0, 8, -12] };

  document.body.insertAdjacentHTML('beforeend', `
    <div class="pm-root" data-tool>
      <div class="pm-dock">
        <button type="button" data-do="near">Postmortem <kbd>P</kbd></button>
        <p>Right-click any section</p>
      </div>
      <div class="pm-menu" role="menu" aria-label="Postmortem" hidden></div>
    </div>
    <dialog class="pm" data-tool aria-labelledby="pm-name">
      <div class="pm-mat"></div>
      <div class="pm-bar">
        <h2 id="pm-name"></h2>
        <button type="button" data-do="prev">Previous</button>
        <button type="button" data-do="next">Next</button>
        <button type="button" data-do="close">Close <kbd>Esc</kbd></button>
      </div>
      <div class="pm-stage">
        <div class="pm-orbit" aria-hidden="true"></div>
        <div class="pm-lab" hidden></div>
        <div class="pm-mark" hidden><b></b></div>
        <div class="pm-boxes" hidden><i></i></div>
        <div class="pm-view" hidden>
          <div class="pm-frame" tabindex="0" role="group" aria-label="The section as visitors see it"></div>
          <div class="pm-actions"><button type="button" data-do="enter">Postmortem this section</button><button type="button" class="pm-quiet" data-do="whole">Back to whole page</button></div>
        </div>
        <p class="pm-caption" role="status"></p>
        <div class="pm-tools">
          <button type="button" data-do="walk" aria-pressed="false">Walk me through</button>
          <label>Pull apart <input type="range" min="0" max="120" value="0"></label>
          <button type="button" data-do="reset">Reset view</button>
        </div>
      </div>
      <div class="pm-panel">
        <div class="pm-tabs" role="tablist" aria-label="Postmortem parts">${Object.entries(TABS).map(([k, t]) => `<button type="button" role="tab" id="pm-tab-${k}" data-tab="${k}" aria-controls="pm-body">${t}</button>`).join('')}</div>
        <div class="pm-body" id="pm-body" role="tabpanel" tabindex="0"></div>
      </div>
    </dialog>`);

  const menu = $('.pm-menu'), dialog = $('dialog.pm');
  const stage = $('.pm-stage'), orbit = $('.pm-orbit'), labStage = $('.pm-lab'), mark = $('.pm-mark'), boxModel = $('.pm-boxes');
  const caption = $('.pm-caption'), body = $('.pm-body'), sectionView = $('.pm-view'), frame = $('.pm-frame'), pull = $('.pm-tools input');

  let id, tab, original, chosen, view, closeLab, walkTimer, labNo = 0;
  let toCopy = new Map(), toOriginal = new Map(); // page element <-> its copy on the table
  const switchedOff = new Map(); // CSS rule -> { css, off:Set } for the CSS tab

  const target = key => key === 'page' ? document.documentElement : $(`[data-pm="${key}"]`);
  const isTool = e => e.closest('[data-tool]') || e.closest('body') && ['SCRIPT', 'LINK'].includes(e.tagName);
  const nameOf = e => e.localName + (e.id ? '#' + e.id : '') + [...e.classList].slice(0, 2).map(c => '.' + c).join('');

  const headNote = e => HEAD_NOTES.find(([selector]) => e.matches(selector));
  const meaning = e => headNote(e)?.[2] || TAGS[e.localName] || 'An HTML element.';

  /* ---------- The copy on the table ---------- */

  // The first solid background behind an element.
  function backdrop(e) {
    for (; e; e = e.parentElement) {
      const c = getComputedStyle(e).backgroundColor;
      if (c !== 'transparent' && c !== 'rgba(0, 0, 0, 0)') return c;
    }
    return 'rgb(255, 255, 255)';
  }

  function makeCopy(source) {
    toCopy = new Map(); toOriginal = new Map();
    const pair = (a, b) => { toCopy.set(a, b); toOriginal.set(b, a); };
    let copy;
    if (id === 'page') {
      // Whole page: plain labelled blocks, otherwise it is too tall to read.
      const block = e => {
        const b = document.createElement('div');
        b.className = 'pm-block';
        b.dataset.name = e.matches('head > *') ? e.localName : nameOf(e);
        pair(e, b);
        b.dataset.note = headNote(e)?.[1] || (e.localName === 'head' ? 'for the browser' : e.localName === 'body' ? 'for the visitor' : '');
        const kids = [...e.children].filter(k => !isTool(k) && k.matches('head, head > *, body, header, main, footer, main > section'));
        b.append(...kids.map(block));
        return b;
      };
      copy = block(source);
      copy.style.width = '900px';
    } else {
      copy = source.cloneNode(true);
      const a = [source, ...source.querySelectorAll('*')], b = [copy, ...copy.querySelectorAll('*')];
      a.forEach((e, i) => {
        pair(e, b[i]);
        const style = getComputedStyle(e);
        // Dark text would vanish on the blue table, so elements with dark text get a see-through paper sheet.
        const [r, g, bl] = style.color.match(/[\d.]+/g).map(Number);
        if (style.color.startsWith('rgb') && r + g + bl < 380 && [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim())) { b[i].classList.add('pm-sheet'); b[i].style.setProperty('--sheet', backdrop(e)); }
        // Inline elements cannot be lifted in 3D.
        if (style.display === 'inline') b[i].style.display = 'inline-block';
        if (b[i].matches('a, button, input, select, textarea, video, audio, iframe')) b[i].tabIndex = -1;
        if (b[i].matches('iframe')) b[i].removeAttribute('src');
        if (b[i].matches('input[type=radio]')) b[i].name = 'copy-' + b[i].name; // a shared name would uncheck the real form
        if (b[i].matches('input, select, textarea')) { b[i].value = e.value; b[i].checked = e.checked; }
      });
      copy.style.width = source.offsetWidth + 'px';
      copy.style.minHeight = source.offsetHeight + 'px';
    }
    copy.classList.add('pm-copy');
    orbit.replaceChildren(copy);
    return copy;
  }

  function place(v, animate = true) {
    orbit.style.transition = animate && !calm.matches ? '' : 'none';
    orbit.style.transform = `translate(-50%, -50%) translate(${v.x}px, ${v.y}px) scale(${v.s}) rotateX(${v.rx}deg) rotateY(${v.ry}deg)`;
    orbit.style.setProperty('--pull', v.pull + 'px');
    pull.value = v.pull;
  }

  const flat = () => tab === 'css' || tab === 'edit'; // clicking and editing need a front view

  function pose() {
    const [gap, rx, ry] = POSE[tab], copy = orbit.firstChild;
    if (!copy) return; // closed before the opening animation started
    const room = flat() ? 0.9 : 0.78;
    const s = Math.min(stage.clientWidth * room / copy.offsetWidth, (stage.clientHeight - 150) * (flat() ? 1 : 0.95) / copy.offsetHeight, 1.6);
    // Few layers need a bigger gap, and a small model needs it too.
    view = { x: 0, y: -45, s, rx, ry, pull: Math.min(120, Math.round(gap * Math.min(1.3, 0.55 / s))) };
    place(view);
  }

  /* ---------- Whole page: show the chosen section as visitors see it ---------- */

  let shown;
  function showSection(e, animate = true) {
    if (id !== 'page' || tab === 'lab' || !e?.matches('[data-pm]')) e = null;
    if (e === shown) return;
    shown = e;
    sectionView.hidden = !e;
    frame.replaceChildren();
    if (!e) return;
    const page = e.cloneNode(true), w = e.offsetWidth, h = e.offsetHeight;
    page.classList.add('pm-render');
    page.inert = true;
    page.style.width = w + 'px';
    $$('iframe', page).forEach(f => f.removeAttribute('src'));
    $$('input[type=radio]', page).forEach(r => { r.name = 'view-' + r.name; }); // a shared name would uncheck the real form
    // Fit the section, but never so small that it cannot be read: tall ones scroll.
    const wide = Math.min(1, stage.clientWidth * 0.88 / w), room = sectionView.clientHeight * 0.8;
    const s = Math.min(wide, Math.max(room / h, wide * 0.8));
    page.style.zoom = s;
    frame.style.width = w * s + 'px';
    frame.style.height = Math.min(h * s, room) + 'px';
    frame.append(page);
    frame.scrollTop = 0;
    const from = toCopy.get(e)?.getBoundingClientRect(), to = frame.getBoundingClientRect();
    // The section grows out of its block.
    if (animate && from && !calm.matches) frame.animate([{ transformOrigin: '0 0', transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`, opacity: 0.3 }, { transformOrigin: '0 0', transform: 'none', opacity: 1 }], { duration: 550, easing: 'cubic-bezier(.2, .8, .2, 1)' });
  }

  /* ---------- Choosing one element ---------- */

  function choose(e, scroll = true) {
    chosen = e;
    $$('.pm-hit', orbit).forEach(c => c.classList.remove('pm-hit'));
    toCopy.get(e)?.classList.add('pm-hit');
    mark.firstChild.textContent = `<${e.localName}>`;
    caption.innerHTML = `<b>&lt;${e.localName}&gt;</b> ${meaning(e)}`;
    $$('[aria-current]', body).forEach(r => r.removeAttribute('aria-current'));
    const row = rows.get(e);
    if (row?.isConnected) {
      row.setAttribute('aria-current', 'true');
      if (scroll) row.scrollIntoView({ block: 'nearest' });
    }
    if (tab === 'inside') showDetails();
    if (tab === 'css') drawCSS();
    if (tab === 'lessons') drawLessons();
    if (tab === 'edit') drawEdit();
    showSection(e);
  }

  // Keep the label on the chosen element while the model turns.
  function follow() {
    if (!dialog.open) return;
    const copy = chosen && toCopy.get(chosen), show = copy && tab !== 'lab';
    mark.hidden = !show || tab === 'css' && !chosen.closest('head');
    boxModel.hidden = !show || tab !== 'css' || !!chosen.closest('head');
    if (show) {
      const r = copy.getBoundingClientRect(), o = stage.getBoundingClientRect();
      if (tab === 'css' && !chosen.closest('head')) {
        const c = getComputedStyle(copy), k = view.s, n = p => (parseFloat(c[p]) || 0) * k;
        const sides = p => ['Top', 'Right', 'Bottom', 'Left'].map(d => n(p + d));
        const m = copy === orbit.firstChild ? [0, 0, 0, 0] : sides('margin').map(x => Math.max(0, x)), p = sides('padding');
        boxModel.style.cssText = `left:${r.left - o.left - m[3]}px;top:${r.top - o.top - m[0]}px;width:${r.width + m[1] + m[3]}px;height:${r.height + m[0] + m[2]}px;border-width:${m.map(x => x + 'px').join(' ')}`;
        boxModel.firstChild.style.borderWidth = p.map(x => x + 'px').join(' ');
      } else {
        const x = Math.max(4, Math.min(r.left - o.left, o.width - 90)), y = Math.max(4, r.top - o.top - 30);
        mark.style.transform = `translate(${x}px, ${y}px)`;
      }
    }
    requestAnimationFrame(follow);
  }

  /* ---------- Tabs ---------- */

  let rows = new Map();

  function drawInside() {
    rows = new Map();
    let n = 0;
    const row = e => {
      const text = e.matches('head > *') ? headNote(e)?.[1] || '' : [...e.childNodes].filter(c => c.nodeType === 3).map(c => c.data.trim()).join(' ').slice(0, 34);
      const li = document.createElement('li');
      li.style.setProperty('--i', Math.min(n++, 40));
      li.innerHTML = `<button type="button"><b>${e.localName}</b>${e.id ? `<i>#${esc(e.id)}</i>` : ''}${[...e.classList].slice(0, 3).map(c => `<i>.${esc(c)}</i>`).join('')}${text ? `<span>${esc(text)}</span>` : ''}</button>`;
      li.firstChild.addEventListener('click', () => { stopWalk(); choose(e, false); });
      rows.set(e, li.firstChild);
      const kids = [...e.children].filter(k => !isTool(k));
      const flat = id === 'page' && e.matches('main > section, header, footer');
      if (kids.length && !flat) {
        const ul = document.createElement('ul');
        kids.forEach((k, i) => {
          // Long runs of the same tag: show two, then say how many more.
          const same = e.localName !== 'head' && kids.length > 8 && i > 1 && k.localName === kids[i - 1].localName && k.localName === kids[i - 2].localName && !k.id && !k.className;
          if (!same) ul.append(row(k));
          else if (ul.lastChild?.dataset.more) { ul.lastChild.dataset.more++; ul.lastChild.textContent = `${ul.lastChild.dataset.more} more <${k.localName}>`; }
          else { const m = document.createElement('li'); m.className = 'pm-more'; m.dataset.more = 1; m.textContent = `1 more <${k.localName}>`; ul.append(m); }
        });
        li.append(ul);
      }
      return li;
    };
    body.innerHTML = `<p class="pm-lead">${SECTIONS[id].inside}</p><div class="pm-detail" role="status"></div><h3>The tree</h3><ul class="pm-tree"></ul>`;
    const root = original;
    $('.pm-tree', body).append(row(root));
  }

  function showDetails() {
    const about = a => ATTRS[`${chosen.localName} ${a.name}`] || ATTRS[a.name];
    const attrs = [...chosen.attributes].filter(about);
    const line = !chosen.matches('head > *') ? '' : chosen.localName === 'style' ? '<style>\n  /* all the CSS of this page */\n</style>' : chosen.outerHTML.replaceAll('&amp;', '&');
    $('.pm-detail', body).innerHTML = `<p><code>${esc(nameOf(chosen))}</code></p><p>${meaning(chosen)}</p>${line ? `<pre class="pm-code">${esc(line)}</pre>` : ''}${attrs.length ? `<dl>${attrs.map(a => `<dt><code>${a.name}</code></dt><dd>${about(a)}</dd>`).join('')}</dl>` : ''}`;
  }

  function allElements() {
    const root = original;
    return [root, ...root.querySelectorAll('*')].filter(e => !isTool(e));
  }

  function drawTags() {
    rows = new Map();
    const groups = Map.groupBy ? Map.groupBy(allElements(), e => e.localName) : allElements().reduce((m, e) => m.set(e.localName, [...(m.get(e.localName) || []), e]), new Map());
    body.innerHTML = `<p class="pm-lead">${groups.size} different tags build this part. Point at one to find it on the table.</p><ul class="pm-taglist"></ul>`;
    let i = 0;
    for (const [name, list] of groups) {
      const li = document.createElement('li');
      li.style.setProperty('--i', i++);
      li.innerHTML = `<button type="button"><b>&lt;${name}&gt;</b><i>${list.length === 1 ? 'once' : list.length + ' times'}</i><span>${TAGS[name] || ''}</span></button>`;
      const light = on => list.forEach(e => toCopy.get(e)?.classList.toggle('pm-lit', on));
      li.firstChild.addEventListener('pointerenter', () => light(true));
      li.firstChild.addEventListener('pointerleave', () => light(false));
      li.firstChild.addEventListener('click', () => { stopWalk(); choose(list.find(e => toCopy.has(e)) || list[0], false); });
      list.forEach(e => rows.set(e, li.firstChild));
      $('ul', body).append(li);
    }
  }

  // Every rule of the site's own CSS that matches the element, with its media query.
  function matchingRules(e) {
    const found = [];
    const walk = (list, media) => [...list].forEach(rule => {
      if (rule.media) { if (matchMedia(rule.media.mediaText).matches) walk(rule.cssRules, rule.media.mediaText); return; }
      if (!rule.selectorText) return;
      const plain = rule.selectorText.replace(/:(hover|focus-visible|focus|visited)/g, '');
      try { if (e.matches(plain)) found.push({ rule, media }); } catch { /* ":focus-visible" alone becomes an empty selector */ }
    });
    walk($('#site-css').sheet.cssRules);
    return found;
  }

  function applyRule(rule) {
    const saved = switchedOff.get(rule);
    rule.style.cssText = saved.lines.filter((_, i) => !saved.off.has(i)).join('; ');
  }

  function drawCSS() {
    if (chosen.closest('head')) {
      body.innerHTML = `<p class="pm-lead">The head is not drawn on the page, so it has no colour, size or space.</p><p><code>${esc(nameOf(chosen))}</code> ${esc(meaning(chosen))}</p><p>Click a part of the body to see its CSS.</p>`;
      return;
    }
    const c = getComputedStyle(chosen), n = p => Math.round(parseFloat(c[p]) || 0);
    const side = p => { const v = ['Top', 'Right', 'Bottom', 'Left'].map(d => n(p + d)); return v.every(x => x === v[0]) ? v[0] : v.join(' '); };
    const r = chosen.getBoundingClientRect();
    body.innerHTML = `<p class="pm-lead">Click any part on the table. Untick a line to see what it was doing. The real page changes too, and comes back when you close.</p>
      <p><code>${esc(nameOf(chosen))}</code></p>
      <div class="pm-model"><span>margin ${side('margin')}</span><div><span>padding ${side('padding')}</span><div>${Math.round(r.width)} × ${Math.round(r.height)}</div></div></div>`;
    const tw = [...chosen.classList].filter(k => TW[k]);
    if (tw.length) body.insertAdjacentHTML('beforeend', `<h3>Tailwind classes</h3><dl class="pm-tw">${tw.map(k => `<dt><code>${esc(k)}</code></dt><dd>${esc(TW[k][1])}<br><code>${esc(TW[k][0])}</code></dd>`).join('')}</dl>`);
    const mine = id === 'page' ? {} : Edits.get(id, chosen);
    if (Object.keys(mine.css || {}).length || mine.off?.length) body.insertAdjacentHTML('beforeend', `<h3>Your own change</h3><p>You wrote this in Try it. It wins over the rules below.</p><pre class="pm-code">${esc([selectorOf(chosen) + ' {', ...(mine.off || []).map(p => `  /* removed: ${p} */`), ...Object.entries(mine.css || {}).map(([p, v]) => `  ${p}: ${v};`), '}'].join('\n'))}</pre>`);
    const rules = matchingRules(chosen);
    body.insertAdjacentHTML('beforeend', `<h3>${rules.length ? 'CSS rules, first to last' : 'No CSS rules for this one'}</h3>${rules.length ? '' : '<p>It uses browser defaults and what it inherits from its parents.</p>'}`);
    rules.forEach(({ rule, media }) => {
      const saved = switchedOff.get(rule) || { css: rule.style.cssText, off: new Set(), lines: rule.style.cssText.split(/;\s*/).filter(Boolean) };
      const box = document.createElement('div');
      box.className = 'pm-code pm-rule';
      box.innerHTML = `${media ? `<em>@media ${esc(media)}</em>` : ''}<strong>${esc(rule.selectorText)} {</strong>${saved.lines.map((l, i) => `<label><input type="checkbox" data-i="${i}" ${saved.off.has(i) ? '' : 'checked'}><span>${esc(l)};</span></label>`).join('')}<strong>}</strong>`;
      box.addEventListener('change', e => {
        switchedOff.set(rule, saved);
        saved.off[e.target.checked ? 'delete' : 'add'](+e.target.dataset.i);
        applyRule(rule);
      });
      body.append(box);
    });
  }

  function restoreCSS() {
    switchedOff.forEach((saved, rule) => { rule.style.cssText = saved.css; });
    switchedOff.clear();
  }

  function drawLessons() {
    const whole = chosen === original;
    const numbers = whole ? TOPICS.filter(t => t[2] === id).map(t => t[0])
      : [...new Set(LESSONS_FOR.filter(([selector]) => chosen.matches(selector)).flatMap(([, list]) => list))];
    const list = numbers.map(no => TOPICS.find(t => t[0] === no));
    const items = a => a.map(s => `<li>${esc(s)}</li>`).join('');
    const about = SECTIONS[id].lesson;
    body.innerHTML = (whole
      ? `<h3>What is this section?</h3><p class="pm-lead">${esc(about.what)}</p>
        <h3>Why does a website need it?</h3><ul class="pm-points pm-why">${items(about.why)}</ul>
        <h3>What goes inside?</h3><ul class="pm-points">${items(about.has)}</ul>
        <h3>How do you build it?</h3><ol class="pm-points">${items(about.steps)}</ol>
        <h3>Common mistake</h3><p class="pm-mistake">${esc(about.mistake)}</p>
        <h3>Topics used in this section</h3><p>Open one to learn it. Or click any part of the model to get the lesson for that part.</p>`
      : `<div class="pm-actions"><button type="button" data-whole>Lesson about the whole section</button></div><div class="pm-detail"></div><h3>Lessons for this &lt;${chosen.localName}&gt;</h3>`) + list.map(([no, title, , text, code], i) =>
      `<details style="--i:${i}" ${!whole && !i ? 'open' : ''} data-no="${no}"><summary><b>${no}</b> ${esc(title)}</summary><p class="pm-lead">${esc(text[0])}</p><ul class="pm-points">${items(text.slice(1))}</ul>${code ? `<pre class="pm-code">${esc(code)}</pre>` : ''}</details>`).join('');
    if (!whole) {
      showDetails();
      $('[data-whole]', body).addEventListener('click', () => choose(original));
    }
  }

  /* ---------- Try it: edit the section ---------- */

  const MODE = on => `<div class="pm-mode">${[['edit', 'Edit this section'], ['lab', 'Practice']].map(([k, t]) => `<button type="button" data-mode="${k}" aria-pressed="${k === on}">${t}</button>`).join('')}</div>`;
  body.addEventListener('click', e => {
    const { mode, lab } = e.target.dataset;
    if (lab) labNo = +lab;
    if (mode || lab) showTab(mode || 'lab');
    if (lab) $(`[data-lab="${lab}"]`, body).focus();
  });

  // A short selector that catches only this element, such as "#hero h1" or "#kites .card:nth-child(2) h3".
  function selectorOf(e) {
    if (e.id) return '#' + e.id;
    const name = x => { const c = [...x.classList].find(k => !TW[k]); return c ? '.' + c : x.localName; };
    const step = x => {
      const family = [...x.parentElement.children], twins = family.filter(s => s.matches(name(x))).length > 1;
      return name(x) + (twins ? `:nth-child(${family.indexOf(x) + 1})` : '');
    };
    // Add parents until only one element is left. If that is not enough, use the exact path with ">".
    let short = '', exact = '';
    for (let x = e; x !== original; x = x.parentElement) {
      short = step(x) + (short && ' ' + short);
      exact = ' > ' + step(x) + exact;
      if (original.querySelectorAll(short).length === 1) return `#${original.id} ${short}`;
    }
    return '#' + original.id + exact;
  }

  // The site's own CSS for one element, as { property: value }. States such as :hover are left out.
  function siteCss(e) {
    const lines = matchingRules(e).filter(({ rule }) => rule.selectorText !== '*' && !/:(hover|focus|visited)/.test(rule.selectorText))
      .map(({ rule }) => switchedOff.get(rule)?.css || rule.style.cssText);
    [...e.classList].forEach(c => { if (/^[a-z-]+: [^…]+$/.test(TW[c]?.[0])) lines.push(TW[c][0]); });
    return readCss([...lines, Edits.remember(e).style].join(';'), () => true).good;
  }

  function drawEdit() {
    const { nodes, words } = Edits.remember(chosen), site = siteCss(chosen), mine = Edits.get(id, chosen), look = getComputedStyle(chosen);
    const now = { ...site, ...mine.css };
    (mine.off || []).forEach(name => delete now[name]);
    const px = name => Math.round(parseFloat(look[name]) || 0);
    // The browser may answer in rgb() or oklch(), so paint one pixel and read it back.
    const pen = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
    const hex = c => { pen.fillStyle = '#fff'; pen.fillRect(0, 0, 1, 1); pen.fillStyle = c; pen.fillRect(0, 0, 1, 1); return '#' + [...pen.getImageData(0, 0, 1, 1).data].slice(0, 3).map(x => x.toString(16).padStart(2, '0')).join(''); };
    const controls = { color: () => hex(look.color), 'background-color': () => hex(look.backgroundColor), 'font-size': () => px('fontSize'), padding: () => px('paddingLeft'), 'border-radius': () => px('borderTopLeftRadius') };
    const sync = () => $$('[data-css]', body).forEach(c => { if (c !== document.activeElement) c.value = controls[c.dataset.css](); });
    body.innerHTML = `${MODE('edit')}
      <p class="pm-lead">Click any part of the section, then change its words or its CSS. Now editing <code>${esc(nameOf(chosen))}</code></p>
      <p class="pm-saved" role="status"></p>
      ${nodes.map((n, i) => `<label class="pm-field">${nodes.length > 1 ? 'Text ' + (i + 1) : 'Text'}<textarea data-text="${i}" rows="${Math.min(8, Math.max(2, n.data.trim().split('\n').length))}">${esc(mine.text?.[i] ?? words[i].trim())}</textarea></label>`).join('')}
      <div class="pm-quick">
        <label>Text colour<input type="color" data-css="color"></label>
        <label>Background<input type="color" data-css="background-color"></label>
        <label>Text size<input type="range" data-css="font-size" min="10" max="140"></label>
        <label>Padding<input type="range" data-css="padding" min="0" max="120"></label>
        <label>Round corners<input type="range" data-css="border-radius" min="0" max="80"></label>
      </div>
      <label class="pm-field">CSS<span class="pm-rulebox"><code>${esc(selectorOf(chosen))} {</code><textarea class="pm-css" rows="${Math.max(5, Object.keys(now).length + 1)}" spellcheck="false" autocapitalize="off" placeholder="color: crimson;">${esc(Object.entries(now).map(([p, v]) => `${p}: ${v};`).join('\n'))}</textarea><code>}</code></span></label>
      <div class="pm-actions"><button type="button" class="pm-quiet" data-reset="part">Reset this part</button><button type="button" class="pm-quiet" data-reset="section">Reset whole section</button></div>`;
    const css = $('.pm-css', body), status = $('.pm-saved', body);
    const tell = (text, bad) => { status.textContent = text; status.classList.toggle('pm-bad', !!bad); };
    const report = () => {
      const count = Edits.count(id);
      tell(count ? `Saved in this browser. You changed ${count} ${count === 1 ? 'part' : 'parts'} of this section.` : 'No changes yet. Everything you change is saved in this browser.');
    };
    report();
    sync();

    const redraw = () => { makeCopy(original); toCopy.get(chosen).classList.add('pm-hit'); };
    const update = () => {
      const { good, bad } = readCss(css.value, (p, v) => CSS.supports(p, v));
      const text = {};
      $$('[data-text]', body).forEach(t => { if (t.value !== words[t.dataset.text].trim()) text[t.dataset.text] = t.value; });
      const saved = Edits.set(id, chosen, { text, ...cssChanges(site, good) });
      redraw();
      sync();
      if (bad[0]?.includes('\n')) tell(`A semicolon ; is missing after: ${bad[0].split('\n')[0]}`, true);
      else if (bad.length) tell(`This CSS does not work yet: ${bad[0]}. Check the spelling and the colon.`, true);
      else if (!saved) tell('Your change works, but this browser does not let the page save it.', true);
      else report();
    };
    $$('textarea', body).forEach(t => t.addEventListener('input', update));
    $$('[data-css]', body).forEach(input => input.addEventListener('input', () => {
      const name = input.dataset.css, line = `${name}: ${input.value}${input.type === 'range' ? 'px' : ''};`;
      const old = new RegExp(`(^|[;\\n])(\\s*)${name}\\s*:[^;]*;?`);
      css.value = old.test(css.value) ? css.value.replace(old, `$1$2${line}`) : css.value.trimEnd() + (css.value.trim() ? '\n' : '') + line;
      update();
    }));
    $('[data-reset=part]', body).addEventListener('click', () => { Edits.set(id, chosen, {}); redraw(); drawEdit(); });
    $('[data-reset=section]', body).addEventListener('click', e => {
      if (!e.target.dataset.sure) { e.target.dataset.sure = 1; e.target.textContent = 'Press again to erase all changes here'; return; }
      Edits.reset(id); redraw(); drawEdit();
    });
  }

  function drawLab() {
    const labs = [LABS[id]].flat(), lab = labs[labNo];
    body.innerHTML = `${id === 'page' ? '' : MODE('lab')}${labs.length > 1 ? `<div class="pm-chips pm-labs">${labs.map((l, i) => `<button type="button" data-lab="${i}" aria-pressed="${i === labNo}">${l.title}</button>`).join('')}</div>` : ''}<h3>${lab.title}</h3><p class="pm-lead">${lab.hint}</p><div class="pm-labpanel"></div>`;
    labStage.replaceChildren();
    closeLab = lab.mount(labStage, $('.pm-labpanel', body));
  }

  function drawPrompt() {
    const { prompt, weak, checks } = SECTIONS[id];
    const text = Object.entries(prompt).map(([k, v]) => `${k}: ${v}`).join('\n\n');
    body.innerHTML = `<p class="pm-lead">Copy this into any AI chat to get a section like this one.</p>
      <div class="pm-actions"><button type="button" data-copy>Copy prompt</button></div>
      <div class="pm-ask">${Object.entries(prompt).map(([k, v], i) => `<div style="--i:${i}"><b>${k}</b><p>${esc(v)}</p><small>${PROMPT_WHY[k]}</small></div>`).join('')}</div>
      <h3>A weak prompt for the same thing</h3><p class="pm-weak">${esc(weak)}</p><p>AI has to guess the words, colours and layout, so you get something that could belong to anyone.</p>
      <h3>Check the answer by hand</h3><ul class="pm-checks">${checks.map(c => `<li><label><input type="checkbox"> ${esc(c)}</label></li>`).join('')}</ul>`;
    $('[data-copy]', body).addEventListener('click', async e => {
      try { await navigator.clipboard.writeText(text); e.target.textContent = 'Copied'; }
      catch {
        // No clipboard access (some browsers on file://): select the text so Ctrl+C works.
        const ask = $('.pm-ask', body);
        ask.replaceChildren(Object.assign(document.createElement('pre'), { className: 'pm-code', textContent: text }));
        getSelection().selectAllChildren(ask);
        e.target.textContent = 'Press Ctrl + C to copy';
      }
      setTimeout(() => { e.target.textContent = 'Copy prompt'; }, 2500);
    });
  }

  function showTab(next, animate = true) {
    stopWalk();
    closeLab?.(); closeLab = null;
    tab = next === 'edit' && id === 'page' ? 'lab' : next; // the whole page is edited one section at a time
    dialog.dataset.tab = tab;
    $$('[role=tab]', dialog).forEach(b => {
      const on = b.dataset.tab === (tab === 'lab' ? 'edit' : tab);
      b.setAttribute('aria-selected', on);
      b.tabIndex = on ? 0 : -1;
      if (on) { body.setAttribute('aria-labelledby', b.id); b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    });
    labStage.hidden = tab !== 'lab';
    orbit.hidden = tab === 'lab';
    if (tab !== 'lab') labStage.replaceChildren();
    body.scrollTop = 0;
    ({ inside: drawInside, tags: drawTags, css: drawCSS, lessons: () => choose(chosen, false), edit: () => choose(chosen === original ? $('h1, h2, .brand', original) || original : chosen, false), lab: drawLab, prompt: drawPrompt })[tab]();
    if (tab === 'inside' || tab === 'tags') choose(chosen, false);
    showSection(chosen);
    if (animate && tab !== 'lab') pose();
  }

  /* ---------- Walk me through ---------- */

  function stopWalk() {
    clearInterval(walkTimer);
    walkTimer = null;
    const b = $('[data-do=walk]');
    b.textContent = 'Walk me through';
    b.setAttribute('aria-pressed', 'false');
  }
  function startWalk() {
    if (tab !== 'inside') showTab('inside');
    // One stop per kind of element, so four equal cards are explained once.
    const seen = new Set();
    const kind = e => nameOf(e) + (headNote(e)?.[1] || '');
    const stops = [original, ...original.querySelectorAll('*')].filter(e => toCopy.has(e) && rows.has(e) && !seen.has(kind(e)) && seen.add(kind(e)));
    let i = 0;
    const step = () => { if (i === stops.length) stopWalk(); else choose(stops[i++]); };
    step();
    walkTimer = setInterval(step, 2800);
    const b = $('[data-do=walk]');
    b.textContent = 'Stop';
    b.setAttribute('aria-pressed', 'true');
  }

  /* ---------- Open, switch, close ---------- */

  // The copy starts exactly on top of the real section, so it looks lifted off the page.
  function onPage() {
    const r = original.getBoundingClientRect(), o = stage.getBoundingClientRect();
    return { x: r.left + r.width / 2 - o.left - o.width / 2, y: r.top + r.height / 2 - o.top - o.height / 2, s: r.width / orbit.firstChild.offsetWidth, rx: 0, ry: 0, pull: 0 };
  }

  function load(key, nextTab, part) {
    id = key;
    labNo = 0;
    original = target(key);
    chosen = part && original.contains(part) ? part : original;
    $('#pm-name').textContent = SECTIONS[key].name;
    orbit.hidden = false;
    makeCopy(original);
    showTab(nextTab, false);
  }

  function open(key, nextTab = 'inside', point = { x: innerWidth / 2, y: innerHeight / 2 }, part) {
    hideMenu();
    if (dialog.open) return change(key, nextTab);
    dialog.style.setProperty('--x', point.x + 'px');
    dialog.style.setProperty('--y', point.y + 'px');
    dialog.showModal();
    load(key, nextTab, part);
    if (tab !== 'lab') {
      if (key !== 'page') { place(onPage(), false); orbit.getBoundingClientRect(); }
      requestAnimationFrame(() => requestAnimationFrame(pose));
    }
    requestAnimationFrame(follow);
    $(`[data-tab=${nextTab}]`).focus();
  }

  function change(key, nextTab = tab) {
    load(key, nextTab);
    if (tab === 'lab') return;
    pose();
    const end = { ...view };
    place({ ...end, x: stage.clientWidth, ry: end.ry + 70 }, false);
    orbit.getBoundingClientRect();
    place(view = end);
  }

  const keys = Object.keys(SECTIONS);
  const move = step => change(keys[(keys.indexOf(id) + step + keys.length) % keys.length], id === 'page' && tab === 'lab' ? 'edit' : tab);

  let closing;
  function close() {
    if (closing || !dialog.open) return;
    closing = true;
    stopWalk();
    const done = () => { dialog.classList.remove('pm-out'); dialog.close(); };
    if (calm.matches) return done();
    dialog.classList.add('pm-out');
    if (tab !== 'lab' && id !== 'page') place(onPage());
    setTimeout(done, 650);
  }
  dialog.addEventListener('cancel', e => { e.preventDefault(); close(); });
  dialog.addEventListener('close', () => {
    closing = false;
    restoreCSS();
    if (dialog.open) return; // already opened again
    closeLab?.(); closeLab = null;
    showSection(null);
    orbit.replaceChildren(); labStage.replaceChildren(); body.replaceChildren();
    dialog.classList.remove('pm-out');
  });

  /* ---------- Turn the model by dragging ---------- */

  let drag;
  stage.addEventListener('pointerdown', e => {
    if (tab === 'lab' || e.target.closest('.pm-tools, .pm-frame, .pm-view button') || e.button) return;
    drag = { x: e.clientX, y: e.clientY, rx: view.rx, ry: view.ry, moved: false, hit: e.target };
  });
  addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 6) return;
    drag.moved = true;
    if (flat()) return;
    view.ry = drag.ry + dx * 0.35;
    view.rx = Math.max(-80, Math.min(80, drag.rx - dy * 0.35));
    place(view, false);
  });
  addEventListener('pointerup', () => {
    if (drag && !drag.moved) {
      let e = drag.hit;
      while (e && !toOriginal.has(e)) e = e.parentElement;
      if (e) { stopWalk(); choose(toOriginal.get(e)); }
    }
    drag = null;
  });
  addEventListener('pointercancel', () => { drag = null; });
  orbit.addEventListener('click', e => e.preventDefault(), true);
  orbit.addEventListener('mousedown', e => e.preventDefault(), true);
  stage.addEventListener('wheel', e => {
    if (tab === 'lab' || e.target.closest('.pm-frame')) return;
    e.preventDefault();
    view.s = Math.max(0.1, Math.min(3, view.s * (e.deltaY > 0 ? 0.92 : 1.08)));
    place(view, false);
  }, { passive: false });
  pull.addEventListener('input', () => { view.pull = +pull.value; place(view, false); });
  addEventListener('resize', () => { if (!dialog.open || tab === 'lab') return;
    pose();
    if (shown) { const e = shown; showSection(null); showSection(e, false); }
  });

  /* ---------- Right-click menu ---------- */

  function hideMenu() { menu.hidden = true; }
  function showMenu(key, x, y, part) {
    menu.innerHTML = `<p>${SECTIONS[key].name}</p>` + [
      ['inside', 'Postmortem this section', 'P'], ['lessons', 'Lesson about this section'], ...(part.closest('[data-pm]') === part ? [] : [['part', `Lesson for this &lt;${part.localName}&gt;`]]), ['tags', 'Which tags are used?'], ['css', 'See its CSS'], ['edit', 'Edit it yourself'], ['prompt', 'Get the AI prompt'], ['page', 'Postmortem the whole page']
    ].map(([k, t, key]) => `<button type="button" role="menuitem" data-go="${k}">${t}${key ? ` <kbd>${key}</kbd>` : ''}</button>`).join('');
    menu.hidden = false;
    menu.style.left = Math.min(x, innerWidth - menu.offsetWidth - 8) + 'px';
    menu.style.top = Math.min(y, innerHeight - menu.offsetHeight - 8) + 'px';
    menu.onclick = e => {
      const go = e.target.closest('[data-go]')?.dataset.go;
      if (!go) return;
      open(go === 'page' ? 'page' : key, { page: 'inside', part: 'lessons' }[go] || go, { x, y }, go === 'part' || go === 'edit' ? part : null);
    };
    $('button', menu).focus({ preventScroll: true });
  }
  document.addEventListener('contextmenu', e => {
    // Shift + right-click and form fields keep the browser's own menu.
    if (e.shiftKey || e.target.closest('[data-tool], input, textarea, select')) return;
    e.preventDefault();
    let { clientX: x, clientY: y } = e;
    if (!x && !y) { const r = e.target.getBoundingClientRect(); x = r.left; y = r.bottom; }
    showMenu(e.target.closest('[data-pm]')?.dataset.pm || 'page', x, Math.max(8, y), e.target);
  });
  document.addEventListener('pointerdown', e => { if (!e.target.closest('.pm-menu')) hideMenu(); });
  addEventListener('scroll', hideMenu, { passive: true });
  menu.addEventListener('keydown', e => {
    const items = $$('button', menu), i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') items[(i + 1) % items.length].focus();
    else if (e.key === 'ArrowUp') items[(i - 1 + items.length) % items.length].focus();
    else if (e.key === 'Escape' || e.key === 'Tab') hideMenu();
    else return;
    if (e.key !== 'Tab') e.preventDefault();
  });

  /* ---------- Buttons and shortcuts ---------- */

  // The section that covers the middle of the screen.
  const nearest = () => $$('[data-pm]').filter(e => e.dataset.pm !== 'nav').find(e => { const r = e.getBoundingClientRect(); return r.top <= innerHeight / 2 && r.bottom > innerHeight / 2; })?.dataset.pm || 'page';

  const actions = {
    near: () => open(nearest()),
    close, prev: () => move(-1), next: () => move(1),
    reset: () => pose(),
    enter: () => change(shown.dataset.pm, 'inside'),
    whole: () => { stopWalk(); choose(original); },
    walk: () => walkTimer ? stopWalk() : startWalk()
  };
  $$('[data-do]').forEach(b => b.addEventListener('click', () => actions[b.dataset.do]()));

  $('.pm-tabs').addEventListener('click', e => { if (e.target.dataset.tab) showTab(e.target.dataset.tab); });
  $('.pm-tabs').addEventListener('keydown', e => {
    const list = Object.keys(TABS), step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = list[(list.indexOf(tab === 'lab' ? 'edit' : tab) + step + list.length) % list.length];
    showTab(next);
    $(`[data-tab=${next}]`).focus();
  });

  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.target.closest?.('input, textarea, select') || dialog.open) return;
    if (e.key.toLowerCase() === 'p') open(nearest());
  });

})();
