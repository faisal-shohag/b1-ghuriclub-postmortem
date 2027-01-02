// Run: node test.js   Checks that the lessons, tags and site still fit together.
const assert = require('node:assert'), fs = require('node:fs'), vm = require('node:vm');
const read = f => fs.readFileSync(__dirname + '/' + f, 'utf8');
const { TAGS, ATTRS, SECTIONS, TOPICS, HEAD_NOTES, LESSONS_FOR, TW, LABS, newRepo, gitRun, gitNext } = vm.runInNewContext(
  read('postmortem/data.js') + read('postmortem/labs.js') + ';({ TAGS, ATTRS, SECTIONS, TOPICS, HEAD_NOTES, LESSONS_FOR, TW, LABS, newRepo, gitRun, gitNext })');
const html = read('index.html').replace(/<!--[\s\S]*?-->/g, '').replace(/(<(style|script)[^>]*>)[\s\S]*?<\/\2>/g, '$1');

assert.equal(TOPICS.length, 54);
assert.equal(new Set(TOPICS.map(t => t[0])).size, 54);
for (const t of TOPICS) assert(SECTIONS[t[2]], `${t[0]} points to a missing section`);
for (const t of TOPICS) assert(t[3].length > 1, `${t[0]} needs a short answer and points`);
for (const key in SECTIONS) {
  assert([LABS[key]].flat().every(l => l?.title && l.hint && l.mount), `${key} has no lab`);
  const { what, why, has, steps, mistake } = SECTIONS[key].lesson;
  assert(what && mistake && why.length && has.length && steps.length, `${key} has an incomplete section lesson`);
  assert(TOPICS.some(t => t[2] === key), `${key} has no lesson`);
  assert(key === 'page' || html.includes(`data-pm="${key}"`), `${key} is not on the page`);
}
for (const [, tag] of html.matchAll(/<([a-z][a-z0-9]*)/g)) {
  assert(TAGS[tag], `<${tag}> has no description`);
  assert(LESSONS_FOR.some(([s]) => s.split(', ').includes(tag)), `<${tag}> has no lesson`);
}
for (const [, list] of LESSONS_FOR) for (const no of list) assert(TOPICS.some(t => t[0] === no), `Lesson ${no} does not exist`);
const workshops = html.slice(html.indexOf('<section class="bg-amber'), html.indexOf('data-pm="join"'));
for (const [, list] of workshops.matchAll(/class="([^"]+)"/g)) for (const c of list.split(' ')) if (c !== 'section') assert(TW[c], `Tailwind class ${c} has no description`);

// A lesson may only name a practice that exists.
const practices = Object.values(LABS).flat().map(l => l.title);
for (const t of TOPICS) for (const p of t[3]) if (/^Practice: [A-Z]\w+.*\.$/.test(p) && t[0].startsWith('1.2')) assert(practices.some(x => p.startsWith(`Practice: ${x}.`)), `${t[0]} names a missing practice`);

assert(HEAD_NOTES.every(n => n.length === 3 && n[2]), 'a head note is incomplete');

// Prompts use plain words. Beginners cannot guess exact sizes and colour codes.
for (const key in SECTIONS) for (const part of Object.values(SECTIONS[key].prompt)) assert.doesNotMatch(part, /\d(px|rem|em|vw|vh|fr|%)|#[0-9a-f]{3,6}\b|\b(bg|text|grid|gap|p|rounded|shadow)-\w/, `${key} prompt is too exact`);

// Following every suggestion must take the work to GitHub.
const repo = newRepo();
assert.match(gitRun(repo, 'git status'), /not a git repository/);
for (let i = 0; i < 5; i++) assert.doesNotMatch(gitRun(repo, gitNext(repo)), /fatal|error/);
assert.equal(repo.pushed, 1);
gitRun(repo, 'edit index.html'); gitRun(repo, 'git add index.html'); gitRun(repo, 'git restore --staged index.html');
assert.match(gitRun(repo, 'git commit -m "x"'), /no changes added/);
gitRun(repo, 'git restore index.html');
assert.match(gitRun(repo, 'git status'), /clean/);
// Students' edits: only real differences are kept, broken lines are reported.
const { readCss, cssChanges } = vm.runInNewContext(read('postmortem/edits.js') + ';({ readCss, cssChanges })');
const css = readCss('color: red;\nmargin: 0; colr: blue; padding', name => ['color', 'margin', 'padding'].includes(name));
assert.equal(JSON.stringify(css), '{"good":{"color":"red","margin":"0"},"bad":["colr: blue","padding"]}');
assert.equal(JSON.stringify(readCss('h1 { color: red; }', () => true)), '{"good":{"color":"red"},"bad":[]}');
assert.equal(JSON.stringify(cssChanges({ color: 'white', margin: '0', gap: '4px' }, css.good)), '{"css":{"color":"red"},"off":["gap"]}');

// Practice pages: ten tasks cover every lesson, and every value a student needs is in the answer.
const versions = ['1-2', '1-3', '1-4'].flatMap(m => [...read(`practice${m}/index.html`).matchAll(/(?:style\.css|snapdom\.js|tasks\.js|suggest\.js|app\.js)(\?v=\d+)?"/g)].map(x => x[1]));
assert(versions.length === 15 && versions[0] && new Set(versions).size === 1, 'practice files need the same ?v= number');
assert(read('practice1-2/app.js').includes("'web-postmortem-practice' + MODULE.id"), 'each practice page must save under its own name');
const lessons = { '1.2': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], '1.3': [1, 2, 3, 4, 5, 6, 7, 8, 'A', 'R'], '1.4': [1, 2, 3, 4, 5, 6, 7, 8] };
for (const module in lessons) {
  const { MODULE, TASKS } = vm.runInNewContext(read(`practice${module.replace('.', '-')}/tasks.js`) + ';({ MODULE, TASKS })');
  assert.equal(MODULE.id, module.replace('.', '-'));
  assert.equal(TASKS.length, 10);
  for (const n of lessons[module]) assert(TASKS.some(t => t.topic.split(' and ').includes(`${module}-${n}`)), `no practice task for ${module}-${n}`);
  for (const t of TASKS) {
    assert(t.checks.length && t.hints.length === 3 && (t.html.done || t.css.done), `${t.title} is incomplete`);
    const answer = (t.html.done ?? '') + (t.css.done ?? '');
    for (const [value] of t.values) assert(answer.includes(value), `${t.title}: ${value} is not in the answer`);
  }
}
console.log('All checks pass');
