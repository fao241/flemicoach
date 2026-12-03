import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const html = read('index.html');
const css = read('styles.css');
const js = read('app.js');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);

test('unique HTML IDs', () => assert.equal(new Set(ids).size, ids.length));
test('navigation targets exist', () => {
  for (const m of html.matchAll(/data-(?:menu-action|view|menu-view)="([^"]+)"/g)) assert.ok(ids.includes(m[1]), m[1]);
});
test('four primary tabs and More', () => {
  assert.equal((html.match(/class="tab(?: active)?" data-view=/g)||[]).length, 4);
  assert.match(html, /id="mobileMore"/);
});
test('responsive navigation rules', () => {
  assert.ok(css.includes('repeat(5,minmax(0,1fr))'));
  assert.ok(css.includes('.nav-icon,.mobile-more{display:none}'));
  assert.ok(css.includes('.tabs .desktop-tab{display:none}'));
});
test('signup is default and landing links are wired', () => {
  assert.ok(html.includes('id="loginForm" class="form-stack hidden"'));
  assert.ok(html.includes('id="signupForm" class="form-stack"'));
  assert.ok(js.includes("qsa('[data-landing-auth]')"));
});
test('More is excluded from normal view routing', () => assert.ok(js.includes("qsa('.tab[data-view]')")));
