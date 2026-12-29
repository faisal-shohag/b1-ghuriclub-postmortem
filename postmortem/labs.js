// The "Try it" tab. Small experiments, one or more per section.
// Each lab gets two empty boxes: stage (left, big) and panel (right, controls).

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Move elements smoothly from their old place to their new place.
function flip(elements, change) {
  const list = [...elements];
  const before = list.map(e => e.getBoundingClientRect());
  change();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  list.forEach((e, i) => {
    const now = e.getBoundingClientRect();
    const x = before[i].left - now.left, y = before[i].top - now.top;
    if (x || y) e.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' });
  });
}

// Buttons and sliders that write CSS. control: { on: selector, p: property, o: [options] } or { min, max, unit }
function cssControls(stage, panel, controls, readout) {
  const values = controls.map(c => c.v ?? c.o[0]);
  const form = document.createElement('div');
  const code = document.createElement('pre');
  code.className = 'pm-code';
  form.innerHTML = controls.map((c, i) => c.o
    ? `<fieldset class="pm-ctl"><legend>${c.p}</legend><div class="pm-chips">${c.o.map(o => `<label><input type="radio" name="ctl${i}" data-i="${i}" value="${o}" ${o === values[i] ? 'checked' : ''}><span>${o}</span></label>`).join('')}</div></fieldset>`
    : `<label class="pm-ctl"><span class="pm-range-name">${c.p} <b>${values[i]}${c.unit}</b></span><input type="range" data-i="${i}" min="${c.min}" max="${c.max}" value="${values[i]}"></label>`).join('');
  const apply = () => {
    const rules = {};
    controls.forEach((c, i) => {
      const value = values[i] + (c.unit || '');
      stage.querySelectorAll(c.on).forEach(e => e.style.setProperty(c.p, value));
      (rules[c.on] ??= []).push(`  ${c.p}: ${value};`);
    });
    code.textContent = Object.entries(rules).map(([s, d]) => `${s} {\n${d.join('\n')}\n}`).join('\n\n');
    readout?.(values);
  };
  form.addEventListener('input', e => {
    const i = e.target.dataset.i;
    values[i] = e.target.value;
    const b = e.target.parentElement.querySelector('b');
    if (b) b.textContent = values[i] + controls[i].unit;
    flip(e.target.type === 'radio' ? stage.querySelectorAll('[data-flip]') : [], apply);
  });
  panel.append(form, code);
  apply();
}

const boxes = n => Array.from({ length: n }, (_, i) => `<div class="lab-box" data-flip>${i + 1}</div>`).join('');

// A tiny pretend Git. It changes `state` and returns what the terminal prints.
function newRepo() {
  return { init: false, remote: false, upstream: false, commits: [], pushed: 0, edits: 1, files: { 'index.html': { work: 1, stage: 0, head: 0 }, 'README.md': { work: 1, stage: 0, head: 0 } } };
}
function gitRun(state, line) {
  const words = line.trim().split(/\s+/);
  const names = Object.keys(state.files);
  const unstaged = names.filter(n => state.files[n].work !== state.files[n].stage);
  const staged = names.filter(n => state.files[n].stage !== state.files[n].head);
  const missing = words.at(-1);

  if (words[0] === 'edit') {
    const file = state.files[words[1]];
    if (!file) return `edit: no file called ${words[1] || '(nothing)'}. Try: edit index.html`;
    file.work = ++state.edits;
    return `(you changed ${words[1]} in your editor)`;
  }
  if (words[0] === 'ls') return names.join('  ');
  if (words[0] === 'pwd') return '/home/student/ghuri-club';
  if (words[0] !== 'git') return `${words[0]}: command not found`;
  if (words[1] === 'init') { const again = state.init; state.init = true; return `${again ? 'Reinitialized existing' : 'Initialized empty'} Git repository in /home/student/ghuri-club/.git/`; }
  if (!state.init) return 'fatal: not a git repository (or any of the parent directories): .git';

  switch (words[1]) {
    case 'status': {
      const lines = ['On branch main'];
      if (staged.length) lines.push('Changes to be committed:', ...staged.map(n => '  ' + n));
      const changed = unstaged.filter(n => state.files[n].stage), untracked = unstaged.filter(n => !state.files[n].stage);
      if (changed.length) lines.push('Changes not staged for commit:', ...changed.map(n => '  modified: ' + n));
      if (untracked.length) lines.push('Untracked files:', ...untracked.map(n => '  ' + n));
      if (lines.length === 1) lines.push('nothing to commit, working tree clean');
      return lines.join('\n');
    }
    case 'add': {
      if (!words[2]) return 'Nothing specified, nothing added.';
      const pick = ['.', '-A'].includes(words[2]) ? names : words.slice(2);
      const bad = pick.find(n => !state.files[n]);
      if (bad) return `fatal: pathspec '${bad}' did not match any files`;
      pick.forEach(n => { state.files[n].stage = state.files[n].work; });
      return '';
    }
    case 'commit': {
      const message = line.match(/-m\s+(?:"([^"]+)"|'([^']+)'|(\S+))/);
      if (!message) return 'In this lab, add a message: git commit -m "What changed"';
      if (!staged.length) {
        if (!unstaged.length) return 'On branch main\nnothing to commit, working tree clean';
        return unstaged.some(n => state.files[n].stage) ? 'no changes added to commit (use "git add")' : 'nothing added to commit but untracked files present (use "git add" to track)';
      }
      staged.forEach(n => { state.files[n].head = state.files[n].stage; });
      const text = message[1] || message[2] || message[3];
      state.commits.push(text);
      return `[main] ${text}\n ${staged.length} file${staged.length > 1 ? 's' : ''} changed`;
    }
    case 'log': return state.commits.length ? [...state.commits].reverse().join('\n') : "fatal: your current branch 'main' does not have any commits yet";
    case 'remote':
      if (words[2] === 'add' && words[3] && words[4]) {
        if (state.remote) return `error: remote ${words[3]} already exists.`;
        state.remote = true; return '';
      }
      return state.remote ? 'origin' : '';
    case 'push':
      if (!state.remote) return 'fatal: No configured push destination.';
      if (!state.commits.length) return 'error: src refspec main does not match any';
      if (!state.upstream && !/-u|--set-upstream/.test(line)) return 'fatal: The current branch main has no upstream branch.\nTo push, use: git push -u origin main';
      state.upstream = true;
      if (state.pushed === state.commits.length) return 'Everything up-to-date';
      state.pushed = state.commits.length;
      return 'To https://github.com/you/ghuri-club.git\n   main -> main';
    case 'restore': {
      const file = state.files[missing];
      if (!file) return words.length < 3 || missing === '--staged' ? 'fatal: you must specify path(s) to restore' : `error: pathspec '${missing}' did not match any file(s) known to git`;
      if (words[2] === '--staged') { file.stage = file.head; return ''; }
      if (!file.stage) return `error: pathspec '${missing}' did not match any file(s) known to git`;
      file.work = file.stage;
      return '';
    }
    default: return `git: '${words[1] || ''}' is not available in this lab. Try status, add, commit, log, remote, push or restore.`;
  }
}
function gitNext(state) {
  const files = Object.values(state.files);
  if (!state.init) return 'git init';
  if (files.some(f => f.stage !== f.head)) return 'git commit -m "Save my work"';
  if (files.some(f => f.work !== f.stage)) return 'git add .';
  if (!state.remote) return 'git remote add origin https://github.com/you/ghuri-club.git';
  if (state.pushed < state.commits.length) return state.upstream ? 'git push' : 'git push -u origin main';
  return 'edit index.html';
}

const LABS = {
  page: {
    title: 'Grow a DOM tree',
    hint: 'Type HTML below. The tree on the left updates as you type. Try to put a tag inside another tag.',
    mount(stage, panel) {
      stage.innerHTML = '<div class="lab-tree" tabindex="0" aria-label="DOM tree"></div>';
      panel.innerHTML = '<label class="pm-ctl"><span>Your HTML</span><textarea class="pm-input" rows="13" spellcheck="false"></textarea></label>';
      const input = panel.querySelector('textarea');
      input.value = '<header>\n  <a href="#">Logo</a>\n</header>\n<main>\n  <h1>Hello</h1>\n  <ul>\n    <li>Paper</li>\n    <li>Bamboo</li>\n  </ul>\n</main>';
      const branch = node => {
        if (node.nodeType === 3) return node.data.trim() ? `<li><i>"${esc(node.data.trim().slice(0, 28))}"</i></li>` : '';
        if (node.nodeType !== 1) return '';
        const kids = [...node.childNodes].map(branch).join('');
        return `<li><b>${node.localName}</b>${kids ? `<ul>${kids}</ul>` : ''}</li>`;
      };
      const draw = () => { stage.firstChild.innerHTML = `<ul>${branch(new DOMParser().parseFromString(input.value, 'text/html').body)}</ul>`; };
      input.addEventListener('input', draw);
      draw();
    }
  },
  nav: {
    title: 'Move the pink box',
    hint: 'Pick a position, then scroll inside the frame. Watch if the pink box leaves a gap, travels or sticks.',
    mount(stage, panel) {
      stage.innerHTML = `<div class="lab-window"><div class="lab-scroll" tabindex="0" aria-label="Scroll area"><div class="lab-parent"><p>Parent (position: relative)</p><div class="lab-row">Box 1</div><div class="lab-row pink">Pink box</div><div class="lab-row above">Box 2 (z-index: 2)</div>${[3, 4, 5, 6, 7, 8].map(n => `<div class="lab-row">Box ${n}</div>`).join('')}</div></div></div>`;
      cssControls(stage, panel, [
        { on: '.pink', p: 'position', o: ['static', 'relative', 'absolute', 'fixed', 'sticky'] },
        { on: '.pink', p: 'top', min: 0, max: 160, v: 20, unit: 'px' },
        { on: '.pink', p: 'left', min: 0, max: 160, v: 40, unit: 'px' },
        { on: '.pink', p: 'z-index', o: ['1', '3'] }
      ]);
    }
  },
  hero: {
    title: 'Flexbox playground',
    hint: 'Pick a value and watch the boxes travel. Drill: can you put them in the exact centre?',
    mount(stage, panel) {
      stage.innerHTML = `<div class="lab-area flex-box">${boxes(5)}</div>`;
      cssControls(stage, panel, [
        { on: '.flex-box', p: 'display', o: ['flex', 'block'] },
        { on: '.flex-box', p: 'flex-direction', o: ['row', 'column', 'row-reverse', 'column-reverse'] },
        { on: '.flex-box', p: 'justify-content', o: ['flex-start', 'center', 'flex-end', 'space-between', 'space-evenly'] },
        { on: '.flex-box', p: 'align-items', o: ['flex-start', 'center', 'flex-end', 'stretch'] },
        { on: '.flex-box', p: 'flex-wrap', o: ['nowrap', 'wrap'] },
        { on: '.flex-box', p: 'gap', min: 0, max: 48, v: 12, unit: 'px' }
      ]);
    }
  },
  story: {
    title: 'Catch it with a selector',
    hint: 'Write a selector. Everything it catches turns yellow. Try to catch only the last list item.',
    mount(stage, panel) {
      stage.innerHTML = '<div class="lab-area lab-select"><h2>Title</h2><p class="intro">Intro text</p><div class="card"><h3>Petkati</h3><p>Card text</p><a href="#">Link</a></div><div class="card" id="festival"><h3>Maladar</h3><p>Card text</p></div><ul><li>Paper</li><li class="intro">Bamboo</li><li>String</li></ul></div>';
      const area = stage.firstChild, all = [...area.querySelectorAll('*')];
      all.forEach(e => { e.dataset.l = e.localName + (e.id ? '#' + e.id : '') + (e.className ? '.' + e.className : ''); });
      const tries = ['p', '.card', '#festival', '*', '.card p', 'h2, h3', '.card > h3', 'li:first-child', 'p.intro', '.card:has(a)'];
      panel.innerHTML = `<label class="pm-ctl"><span>Selector</span><input class="pm-input" value="p" spellcheck="false" autocapitalize="off"></label><p class="pm-count" role="status"></p><div class="pm-chips">${tries.map(t => `<button type="button">${esc(t)}</button>`).join('')}</div>`;
      const input = panel.querySelector('input'), count = panel.querySelector('.pm-count');
      const run = () => {
        const copy = document.createDocumentFragment();
        copy.append(...area.cloneNode(true).childNodes);
        const twins = [...copy.querySelectorAll('*')];
        let hits = [];
        try { hits = [...copy.querySelectorAll(input.value)]; count.textContent = `Catches ${hits.length} of ${all.length} elements`; }
        catch { count.textContent = 'Not a complete selector yet'; }
        all.forEach((e, i) => e.toggleAttribute('data-hit', hits.includes(twins[i])));
      };
      input.addEventListener('input', run);
      panel.querySelector('.pm-chips').addEventListener('click', e => { if (e.target.matches('button')) { input.value = e.target.textContent; run(); } });
      run();
    }
  },
  kites: {
    title: 'Box model sliders',
    hint: 'Drag the sliders. Then switch box-sizing and see how the real size changes.',
    mount(stage, panel) {
      stage.innerHTML = '<div class="lab-area lab-model"><div class="model-margin"><span>margin</span><div class="box"><span>padding</span><div class="model-content">content</div></div></div></div>';
      const count = document.createElement('p');
      count.className = 'pm-count';
      const box = stage.querySelector('.box');
      cssControls(stage, panel, [
        { on: '.box', p: 'box-sizing', o: ['border-box', 'content-box'] },
        { on: '.box', p: 'width', min: 140, max: 300, v: 220, unit: 'px' },
        { on: '.box', p: 'height', min: 80, max: 260, v: 140, unit: 'px' },
        { on: '.box', p: 'padding', min: 0, max: 60, v: 28, unit: 'px' },
        { on: '.box', p: 'border-width', min: 0, max: 24, v: 6, unit: 'px' },
        { on: '.box', p: 'margin', min: 0, max: 60, v: 24, unit: 'px' }
      ], () => { count.textContent = `You asked for ${parseInt(box.style.width)} × ${parseInt(box.style.height)}. On screen the box is ${box.offsetWidth} × ${box.offsetHeight}.`; });
      panel.prepend(count);
    }
  },
  calendar: {
    title: 'Grid playground',
    hint: 'Change the columns, then make box 1 wider and taller. The other boxes find new places on their own.',
    mount(stage, panel) {
      stage.innerHTML = `<div class="lab-area grid-box">${boxes(9)}</div>`;
      stage.querySelector('.lab-box').classList.add('box-1');
      cssControls(stage, panel, [
        { on: '.grid-box', p: 'grid-template-columns', o: ['repeat(3, 1fr)', '1fr', 'repeat(5, 1fr)', '2fr 1fr 1fr', '100px 1fr'] },
        { on: '.box-1', p: 'grid-column', o: ['auto', 'span 2', '2', '1 / -1'] },
        { on: '.box-1', p: 'grid-row', o: ['auto', 'span 2'] },
        { on: '.grid-box', p: 'gap', min: 0, max: 40, v: 10, unit: 'px' }
      ]);
    }
  },
  media: {
    title: 'Video attributes',
    hint: 'Switch attributes on and off. Notice that browsers only autoplay a video when it is muted.',
    mount(stage, panel) {
      const attrs = { controls: true, muted: true, loop: false, autoplay: false, poster: true };
      panel.innerHTML = `<div class="pm-chips">${Object.keys(attrs).map(a => `<label><input type="checkbox" value="${a}" ${attrs[a] ? 'checked' : ''}><span>${a}</span></label>`).join('')}</div><pre class="pm-code"></pre>`;
      const draw = () => {
        const on = Object.keys(attrs).filter(a => attrs[a]).map(a => a === 'poster' ? 'poster="assets/kites.jpg"' : a);
        const html = `<video src="assets/kites.mp4" ${on.join(' ')}></video>`;
        stage.innerHTML = `<div class="lab-area lab-video">${html}</div>`;
        panel.querySelector('pre').textContent = `<video\n  src="assets/kites.mp4"${on.map(a => '\n  ' + a).join('')}>\n</video>`;
      };
      panel.addEventListener('change', e => { attrs[e.target.value] = e.target.checked; draw(); });
      draw();
    }
  },
  workshops: {
    title: 'Take the card apart, class by class',
    hint: 'Press a class to switch it off or on. Press Remove all, then rebuild the card from memory.',
    mount(stage, panel) {
      const parts = [
        ['Card', 'li', 'flex flex-col gap-3 rounded-2xl bg-white p-6 shadow-lg'],
        ['Date', 'p', 'text-sm text-slate-600'],
        ['Title', 'h3', 'text-2xl font-bold'],
        ['Link', 'a', 'rounded-full bg-slate-900 px-5 py-3 text-center font-bold text-white no-underline hover:bg-pink-700']
      ];
      stage.innerHTML = '<div class="lab-area lab-tw"><ul class="list-none"><li><p>8 January, 3 pm</p><h3>Paper and bamboo</h3><span>Cut the paper, bend the bow, glue the frame.</span><a href="#">Book paper and bamboo</a></li></ul></div>';
      panel.innerHTML = '<div class="pm-actions"><button type="button" data-all="0">Remove all</button><button type="button" data-all="1">Put all back</button></div><p class="pm-count" role="status">Press a class to see its CSS.</p>' +
        parts.map(([name, tag, list], i) => `<fieldset class="pm-ctl"><legend>${name} <code>&lt;${tag}&gt;</code></legend><div class="pm-chips">${list.split(' ').map(c => `<label><input type="checkbox" checked data-i="${i}" value="${c}"><span>${c}</span></label>`).join('')}</div></fieldset>`).join('');
      const draw = () => parts.forEach(([, tag], i) => {
        stage.querySelector('li' + (tag === 'li' ? '' : ' ' + tag)).className = [...panel.querySelectorAll(`[data-i="${i}"]:checked`)].map(c => c.value).join(' ');
      });
      panel.addEventListener('change', e => {
        const [css, words] = TW[e.target.value];
        panel.querySelector('.pm-count').innerHTML = `<b>${esc(e.target.value)}</b> ${esc(words)}.<br><code>${esc(css)}</code>`;
        draw();
      });
      panel.addEventListener('click', e => {
        if (!e.target.dataset.all) return;
        panel.querySelectorAll('[data-i]').forEach(c => { c.checked = e.target.dataset.all === '1'; });
        draw();
      });
      draw();
    }
  },
  join: {
    title: 'One tag, many fields',
    hint: 'Pick a type and use the field on the left. Only one word in the HTML changes.',
    mount(stage, panel) {
      const types = { text: 'Any short text.', email: 'Checks for an @ sign. Phones show @ on the keyboard.', password: 'Hides the letters.', number: 'Numbers only, with small arrows.', tel: 'Phones show the number pad.', date: 'Opens a date picker.', time: 'Hours and minutes.', color: 'Opens a colour picker.', range: 'A slider.', checkbox: 'Yes or no.', radio: 'One choice from a group.', file: 'Picks a file from the device.', search: 'Text with a small clear button.', url: 'Checks for a full web address.' };
      stage.innerHTML = '<form class="lab-area lab-input"><label for="lab-field">Your answer</label><input id="lab-field"><button type="submit">Check my answer</button><p role="status"></p></form>';
      const field = stage.querySelector('input'), form = stage.firstChild, message = stage.querySelector('p');
      panel.innerHTML = `<div class="pm-chips">${Object.keys(types).map((t, i) => `<label><input type="radio" name="lab-type" value="${t}" ${i ? '' : 'checked'}><span>${t}</span></label>`).join('')}</div><p class="pm-count" role="status"></p><pre class="pm-code"></pre>`;
      const draw = type => {
        field.type = type;
        if (type !== 'file') field.value = type === 'color' ? '#d11d61' : type === 'range' ? '50' : '';
        message.textContent = '';
        panel.querySelector('.pm-count').textContent = types[type];
        panel.querySelector('pre').textContent = `<label for="answer">Your answer</label>\n<input type="${type}" id="answer">`;
      };
      panel.addEventListener('change', e => draw(e.target.value));
      form.addEventListener('submit', e => { e.preventDefault(); message.textContent = 'The browser accepts this answer.'; });
      draw('text');
    }
  },
  diary: {
    title: 'Pretend terminal',
    hint: 'Type a command or press the suggested one. Watch your files travel to GitHub. Nothing here touches your computer.',
    mount(stage, panel) {
      let state = newRepo(), seen = new Set();
      const columns = ['Working folder', 'Staging area', 'Your commits', 'GitHub'];
      stage.innerHTML = `<div class="lab-git">${columns.map(c => `<section><h3>${c}</h3><ul></ul></section>`).join('')}</div>`;
      panel.innerHTML = '<pre class="pm-code pm-term" tabindex="0" aria-live="polite" aria-label="Terminal output">$ </pre><form class="pm-prompt"><label for="git-line">$</label><input id="git-line" class="pm-input" placeholder="git status" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="submit">Run</button></form><p>Next step:</p><div class="pm-chips"><button type="button" data-next></button></div><p>Also try:</p><div class="pm-chips"><button type="button">git status</button><button type="button">git log</button><button type="button">edit index.html</button><button type="button">git restore index.html</button><button type="button">git restore --staged index.html</button><button type="button" data-reset>Start again</button></div>';
      const term = panel.querySelector('pre'), input = panel.querySelector('input'), next = panel.querySelector('[data-next]');
      const draw = () => {
        const files = Object.entries(state.files);
        const lists = [
          files.filter(([, f]) => f.work !== f.stage).map(([n, f]) => [n, n + f.work]),
          files.filter(([, f]) => f.stage !== f.head).map(([n, f]) => [n, n + f.stage]),
          state.commits.map((c, i) => [c, 'c' + i]),
          state.commits.slice(0, state.pushed).map((c, i) => [c, 'c' + i])
        ];
        const now = new Set();
        stage.querySelectorAll('ul').forEach((ul, i) => {
          ul.innerHTML = lists[i].map(([text, key]) => { now.add(i + key); return `<li class="${seen.has(i + key) ? '' : 'arrive'}">${esc(text)}</li>`; }).join('') || '<li class="empty">empty</li>';
        });
        seen = now;
        next.textContent = gitNext(state);
      };
      const run = line => {
        if (!line.trim()) return;
        const out = gitRun(state, line);
        term.textContent += `${line}\n${out ? out + '\n' : ''}$ `;
        term.scrollTop = term.scrollHeight;
        draw();
      };
      panel.querySelector('form').addEventListener('submit', e => { e.preventDefault(); run(input.value); input.value = ''; });
      panel.addEventListener('click', e => {
        const b = e.target.closest('.pm-chips button');
        if (!b) return;
        if ('reset' in b.dataset) { state = newRepo(); seen = new Set(); term.textContent = '$ '; draw(); } else run(b.textContent);
      });
      draw();
    }
  },
  footer: {
    title: 'Squeeze the whole page',
    hint: 'Drag the width. Watch the menu, the kites and the cards change at 768px and 1024px.',
    mount(stage, panel) {
      stage.innerHTML = `<div class="lab-device"><iframe title="This page at another width" src="${esc(location.pathname)}?plain"></iframe></div>`;
      panel.innerHTML = '<label class="pm-ctl"><span class="pm-range-name">Screen width <b></b></span><input type="range" min="320" max="1280" value="375"></label><div class="pm-chips"><button type="button" data-w="375">Phone 375</button><button type="button" data-w="768">Tablet 768</button><button type="button" data-w="1280">Desktop 1280</button></div><p class="pm-count" role="status"></p><pre class="pm-code"></pre>';
      const range = panel.querySelector('input'), device = stage.firstChild, frame = device.firstChild;
      const draw = () => {
        const w = +range.value, W = stage.clientWidth - 48, H = stage.clientHeight - 48;
        const scale = Math.min(1, W / w), h = Math.min(H / scale, 900);
        device.style.cssText = `width:${w * scale}px;height:${h * scale}px`;
        frame.style.cssText = `width:${w}px;height:${h}px;transform:scale(${scale})`;
        panel.querySelector('b').textContent = w + 'px';
        panel.querySelector('.pm-count').textContent = w < 768 ? 'Phone: one column, no media query is active.' : w < 1024 ? 'Tablet: the 768px rules are active.' : 'Desktop: both sets of rules are active.';
        panel.querySelector('pre').textContent = `/* always */\n.cards { display: grid; }\n\n${w < 768 ? '/* waiting for 768px */' : '@media (min-width: 768px) {\n  .cards { grid-template-columns: repeat(2, 1fr); }\n}'}\n\n${w < 1024 ? '/* waiting for 1024px */' : '@media (min-width: 1024px) {\n  .cards { grid-template-columns: repeat(4, 1fr); }\n}'}`;
      };
      range.addEventListener('input', draw);
      panel.addEventListener('click', e => { if (e.target.dataset.w) { range.value = e.target.dataset.w; draw(); } });
      const watch = new ResizeObserver(draw);
      watch.observe(stage);
      return () => watch.disconnect();
    }
  }
};

// More practice for sections that carry several topics.
LABS.page = [LABS.page, {
  title: 'One style, three places',
  hint: 'The same sentence gets a colour from three places. Switch them on and off. Which one wins?',
  mount(stage, panel) {
    const colour = { external: 'blue', internal: 'green', inline: 'crimson' };
    stage.innerHTML = '<div class="lab-area lab-three"><div></div></div>';
    const root = stage.querySelector('.lab-three div').attachShadow({ mode: 'open' }); // its own small page, with real style tags
    panel.innerHTML = `<fieldset class="pm-ctl"><legend>Switched on</legend><div class="pm-chips">${Object.keys(colour).map(k => `<label><input type="checkbox" value="${k}" checked><span>${k}: ${colour[k]}</span></label>`).join('')}</div></fieldset>
      <fieldset class="pm-ctl"><legend>Which comes last in the head?</legend><div class="pm-chips"><label><input type="radio" name="lab-last" value="internal" checked><span>style tag</span></label><label><input type="radio" name="lab-last" value="external"><span>link tag</span></label></div></fieldset>
      <p class="pm-count" role="status"></p><pre class="pm-code"></pre>`;
    const draw = () => {
      const on = [...panel.querySelectorAll('[type=checkbox]:checked')].map(c => c.value), last = panel.querySelector('[type=radio]:checked').value;
      const head = (last === 'internal' ? ['external', 'internal'] : ['internal', 'external']).filter(k => on.includes(k));
      root.innerHTML = head.map(k => `<style>p { color: ${colour[k]}; }</style>`).join('') + `<p ${on.includes('inline') ? `style="color: ${colour.inline};"` : ''}>Fly a paper kite</p>`;
      const winner = on.includes('inline') ? 'inline' : head.at(-1);
      panel.querySelector('.pm-count').textContent = !winner ? 'No style. The browser uses its own colour.'
        : winner === 'inline' ? 'Inline wins. It sits on the tag itself, so it beats the other two.'
        : head.length === 2 ? `The ${winner} style wins. Both use the selector p, so the last one in the head wins.` : `Only the ${winner} style is left, so it wins.`;
      const code = { external: '  <link rel="stylesheet" href="site.css">\n  <!-- site.css: p { color: blue; } -->', internal: '  <style>\n    p { color: green; }\n  </style>' };
      panel.querySelector('pre').textContent = `<head>\n${head.map(k => code[k] + '\n').join('')}</head>\n<body>\n  <p${on.includes('inline') ? ' style="color: crimson;"' : ''}>Fly a paper kite</p>\n</body>`;
    };
    panel.addEventListener('change', draw);
    draw();
  }
}, {
  title: 'Module 1.2 checklist',
  hint: 'Tick a line only when you can do it without help. Your ticks are saved in this browser.',
  mount(stage, panel) {
    const KEY = 'web-postmortem-checklist';
    const skills = ['Make an HTML file with head and body', 'Use h1, h2, h3 and p in the right place', 'Add a list, a link, a picture with alt text and a button', 'Build a form with labels, two input types and a select', 'Draw the DOM tree of a small page', 'Say when to use external, internal and inline CSS', 'Select by tag, class and id, and select p inside .card', 'Name the four layers of the box model', 'Set a font, a text size, a line height and a background', 'Explain block, inline and inline-block', 'Explain display: none and visibility: hidden'];
    let done = [];
    try { done = JSON.parse(localStorage.getItem(KEY)) || []; } catch { /* storage blocked or damaged: start empty */ }
    if (!Array.isArray(done)) done = [];
    stage.innerHTML = `<div class="lab-area lab-task"><p class="lab-score" role="status"></p><progress max="${skills.length}"></progress><h3>Practice task</h3><p>Make a page about one thing you like. No AI for this one.</p><ol><li>Write the HTML: h1, two paragraphs, a list, a picture and a link.</li><li>Open it in the browser. Does it read well without CSS?</li><li>Add a style tag with five rules: font, colour, background, padding and border.</li><li>Use one class and one id.</li><li>Add a small form with a label and a button.</li></ol></div>`;
    panel.innerHTML = `<ul class="pm-checks">${skills.map((s, i) => `<li><label><input type="checkbox" value="${i}" ${done.includes(i) ? 'checked' : ''}> ${esc(s)}</label></li>`).join('')}</ul><div class="pm-actions"><button type="button" class="pm-quiet">Clear all ticks</button></div>`;
    const draw = () => {
      done = [...panel.querySelectorAll(':checked')].map(c => +c.value);
      stage.querySelector('.lab-score').textContent = done.length === skills.length ? 'All done. You are ready for module 1.3.' : `${done.length} of ${skills.length} done`;
      stage.querySelector('progress').value = done.length;
    };
    const save = () => { draw(); try { localStorage.setItem(KEY, JSON.stringify(done)); } catch { /* ticks still work until the page closes */ } };
    panel.addEventListener('change', save);
    panel.querySelector('button').addEventListener('click', () => { panel.querySelectorAll('input').forEach(c => { c.checked = false; }); save(); });
    draw();
  }
}];

LABS.story = [LABS.story, {
  title: 'Text tags, one by one',
  hint: 'Pick a tag and see how the browser shows it without any CSS.',
  mount(stage, panel) {
    const tags = { h1: 'The main heading. One per page.', h2: 'The heading of a section.', h3: 'A heading inside a section.', h4: 'A heading inside an h3 part.', h5: 'One level deeper. You rarely need it.', h6: 'The deepest level.', p: 'A paragraph.', strong: 'Important text. Looks bold.', b: 'Bold look only, no extra meaning.', em: 'Stressed text. Looks italic.', i: 'Italic look only, such as a foreign word.', u: 'Underline. Take care: it can look like a link.', mark: 'Highlighted text.', small: 'Side notes, such as copyright.', del: 'Text that was removed, such as an old price.', sub: 'Below the line, as in H2O.', sup: 'Above the line, as in 14th.' };
    const block = /^(h\d|p)$/;
    stage.innerHTML = '<div class="lab-area lab-text"></div>';
    panel.innerHTML = `<div class="pm-chips">${Object.keys(tags).map((t, i) => `<label><input type="radio" name="lab-tag" value="${t}" ${i ? '' : 'checked'}><span>${t}</span></label>`).join('')}</div><p class="pm-count" role="status"></p><pre class="pm-code"></pre>`;
    const draw = tag => {
      const words = { sub: ['H', '2', 'O'], sup: ['14', 'th', ' January'], del: ['Now ৳40, before ', '৳50', ''] }[tag] || ['Shakrain is a ', 'kite festival', ' in Old Dhaka.'];
      const html = block.test(tag) ? `<${tag}>Shakrain kite festival</${tag}>` : `<p>${words[0]}<${tag}>${words[1]}</${tag}>${words[2]}</p>`;
      stage.firstChild.innerHTML = html;
      panel.querySelector('.pm-count').textContent = tags[tag];
      panel.querySelector('pre').textContent = html;
    };
    panel.addEventListener('change', e => draw(e.target.value));
    draw('h1');
  }
}, {
  title: 'Font and background',
  hint: 'Change the letters, then what is behind them. Keep the text easy to read.',
  mount(stage, panel) {
    stage.innerHTML = '<div class="lab-area lab-font"><div class="words">Every January, kites fill the sky over Old Dhaka.</div></div>';
    cssControls(stage, panel, [
      { on: '.words', p: 'font-family', o: ['Arial, sans-serif', 'Georgia, serif', 'Courier New, monospace'] },
      { on: '.words', p: 'font-size', min: 12, max: 60, v: 28, unit: 'px' },
      { on: '.words', p: 'font-weight', o: ['400', '700'] },
      { on: '.words', p: 'line-height', o: ['1.5', '1', '2.2'] },
      { on: '.words', p: 'color', o: ['navy', 'white', 'crimson'] },
      { on: '.words', p: 'background-color', o: ['lightblue', 'gold', 'navy'] },
      { on: '.words', p: 'background-image', o: ['none', 'url(assets/petkati.svg)', 'url(assets/kites.jpg)'] },
      { on: '.words', p: 'background-size', o: ['auto', 'cover', 'contain', '60px'] },
      { on: '.words', p: 'background-repeat', o: ['repeat', 'no-repeat'] }
    ]);
  }
}];

LABS.kites = [LABS.kites, {
  title: 'Display, visibility and shadow',
  hint: 'Watch the words around the pink box. Does the box keep its place?',
  mount(stage, panel) {
    stage.innerHTML = '<div class="lab-area lab-show">These words come before the box. <span class="box">Box</span> These words come after the box, on the same line if there is room.</div>';
    const count = document.createElement('p'), box = stage.querySelector('.box');
    count.className = 'pm-count';
    count.setAttribute('role', 'status');
    cssControls(stage, panel, [
      { on: '.box', p: 'display', o: ['inline', 'block', 'inline-block', 'none'] },
      { on: '.box', p: 'width', min: 60, max: 300, v: 160, unit: 'px' },
      { on: '.box', p: 'height', min: 30, max: 160, v: 80, unit: 'px' },
      { on: '.box', p: 'visibility', o: ['visible', 'hidden'] },
      { on: '.box', p: 'box-shadow', o: ['none', '6px 6px 0 navy', '0 8px 24px gray', '0 0 20px crimson'] }
    ], () => {
      const how = { inline: 'inline: it stays in the line of text. width and height do nothing.', block: 'block: it takes its own line. width and height work.', 'inline-block': 'inline-block: it stays in the line, and width and height work.', none: 'none: the box is gone, and so is its space.' }[box.style.display];
      count.textContent = how + (box.style.visibility === 'hidden' && box.style.display !== 'none' ? ' visibility: hidden: you cannot see it, but its space stays.' : '');
    });
    panel.prepend(count);
  }
}];
