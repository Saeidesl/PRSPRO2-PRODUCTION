'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const source = fs.readFileSync(
  path.join(__dirname, '..', 'js', 'modules', 'dashboard-redesign.js'),
  'utf8'
);
const page = fs.readFileSync(
  path.join(__dirname, '..', 'pages', 'dashboard.html'),
  'utf8'
);

test('dashboard requests the lean tracking projection with an isolated cache key', () => {
  assert.match(source, /getCached\('\/projects', 'dashboard_projects_tracking_v1', \{\s*query: \{ view: 'tracking' \}/);
  assert.match(source, /getFresh\('\/projects', 'dashboard_projects_tracking_v1', \{\s*query: \{ view: 'tracking' \}/);
  assert.doesNotMatch(source, /dashboard_projects_lookup/);
});

test('dashboard page cache-busts the changed tracking module', () => {
  assert.ok(page.includes('dashboard-redesign.js?v=20261210-tracking-projection-3'));
});

test('dashboard defers optional lookup loading until advanced filters are opened', () => {
  const initStart = source.indexOf('    init: function () {');
  const initEnd = source.indexOf('\n    },', initStart);
  assert.ok(initStart >= 0 && initEnd > initStart, 'dashboard init method must exist');
  assert.doesNotMatch(source.slice(initStart, initEnd), /loadLookups/);
  const projectsStart = source.indexOf('    loadProjects: async function () {');
  const projectsEnd = source.indexOf('\n    },', projectsStart);
  assert.ok(projectsStart >= 0 && projectsEnd > projectsStart, 'dashboard loadProjects method must exist');
  assert.doesNotMatch(source.slice(projectsStart, projectsEnd), /loadWorkflowLookup|loadLookups/);
  assert.ok(source.includes('if (open && !self.lookupsLoaded) self.loadLookups();'));
});

test('dashboard uses the server-resolved project status label when present', () => {
  assert.match(source, /projectStatusLabel: function \(status, project\)/);
  assert.match(source, /project && project\.OverallStatusName/);
  assert.match(source, /this\.projectStatusLabel\(status, project\)/);
});
