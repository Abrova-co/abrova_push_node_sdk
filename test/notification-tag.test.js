const { test } = require('node:test');
const assert = require('node:assert');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const ts = require('typescript');
const { Scheduled } = require('../dist/modules/scheduled');

test('notificationTag is sent as given', async () => {
  const calls = [];
  const s = new Scheduled({ post: async (path, body) => (calls.push(body), body) });
  await s.create({ title: 't', body: 'b', targetType: 'all', scheduledAt: '2030-01-01T00:00:00Z', notificationTag: 'order-1', notificationTagSilent: true });
  assert.strictEqual(calls[0].notificationTag, 'order-1');
  assert.strictEqual(calls[0].notificationTagSilent, true);
});

test('SendPushOptions has both fields, optional', () => {
  const types = readFileSync(join(__dirname, '../dist/types.d.ts'), 'utf8');
  const source = ts.createSourceFile('t.ts', types, ts.ScriptTarget.Latest);
  const options = source.statements.find((n) => ts.isInterfaceDeclaration(n) && n.name.text === 'SendPushOptions');
  for (const name of ['notificationTag', 'notificationTagSilent']) {
    assert.ok(options.members.find((m) => m.name.getText(source) === name)?.questionToken, name);
  }
});
