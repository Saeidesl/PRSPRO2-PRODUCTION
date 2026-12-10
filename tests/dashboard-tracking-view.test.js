'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const source = fs.readFileSync(
  path.join(__dirname, '..', 'js', 'modules', 'dashboard-redesign.js'),
  'utf8'
);

test('dashboard requests the lean tracking projection with an isolated cache key', () => {
  assert.match(source, /getCached\('\/projects', 'dashboard_projects_tracking_v1', \{\s*query: \{ view: 'tracking' \}/);
  assert.match(source, /getFresh\('\/projects', 'dashboard_projects_tracking_v1', \{\s*query: \{ view: 'tracking' \}/);
  assert.doesNotMatch(source, /dashboard_projects_lookup/);
});

test('dashboard uses the server-resolved project status label when present', () => {
  assert.match(source, /projectStatusLabel: function \(status, project\)/);
  assert.match(source, /project && project\.OverallStatusName/);
  assert.match(source, /this\.projectStatusLabel\(status, project\)/);
});
