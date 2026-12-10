'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const read = (name) => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');

test('project creators can load their own draft projects without PROJECT_VIEW', () => {
  const source = read('js/modules/events.js');
  assert.ok(source.includes("const canLoadProjectOptions = isAdmin ||"));
  assert.ok(source.includes("permissions.indexOf('PROJECT_VIEW') !== -1 ||"));
  assert.ok(source.includes("permissions.indexOf('PROJECT_CREATE') !== -1;"));
  assert.ok(source.includes("if (canLoadProjectOptions) {"));
  assert.ok(source.includes("PMS.Api.getCached('/projects', PROJECTS_CACHE_KEY + '_event_picker'"));
  assert.ok(source.includes("query: { view: 'event-picker' }"));
});

test('project event types remain selectable for users who can create projects', () => {
  const source = read('js/modules/events.js');
  assert.ok(source.includes("this.canAccessProjectOptions = isAdmin ||"));
  assert.ok(source.includes("permissions.indexOf('PROJECT_CREATE') !== -1;"));
  assert.ok(source.includes("if (isProjectEvent && !self.canAccessProjectOptions) return;"));
  assert.ok(source.includes("option.dataset.allowOnDraft = String(type.AllowOnDraft"));
});


test('draft project event types stay visible while disallowed types are disabled with an explanation', () => {
  const source = read('js/modules/events.js');
  assert.match(source, /option\.disabled = !!reason/);
  assert.match(source, /\(reason \? restricted : available\)\.push\(option\)/);
  assert.match(source, /غیرمجاز برای پیش‌نویس/);
  assert.match(source, /selectedType\.AllowOnDraft/);
});


test('SYS_ADMIN can select project event types on any workflow stage including drafts', () => {
  const source = read('js/modules/events.js');
  assert.match(source, /if \(self\.isSystemAdmin\) return ''/);
  assert.match(source, /!self\.isSystemAdmin && isProjectEvent && isDraftProject/);
  assert.match(source, /!this\.isSystemAdmin && selectedProject/);
});


test('successful event submission refreshes project stage data before rendering the project queues', () => {
  const source = read('js/modules/events.js');
  assert.match(source, /await Promise\.all\(\[\s*this\.reloadEvents\(\),\s*this\.reloadProjectOptions\(\)\s*\]\)/);
  assert.match(source, /reloadProjectOptions: async function \(\)/);
  assert.match(source, /PMS\.Api\.getFresh\('\/projects', cacheKey, \{\s*query: \{ view: 'event-picker' \}/);
  assert.match(source, /this\.projects = this\.normalize\(freshProjects\)/);
  assert.match(source, /this\.projectOptionsToken = sessionToken/);
});
