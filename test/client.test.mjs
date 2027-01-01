import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8');

function loadModule() {
  let definition;
  const sandbox = {
    window: { __ModuleLoader__: { load(value) { definition = value; } } },
  };
  new vm.Script(source, { filename: 'client.js' }).runInNewContext(sandbox);
  assert.ok(definition, 'client registered a module loader definition');
  let requested = [];
  const React = { createElement() { throw new Error('render is not part of this smoke test'); } };
  const exports = definition.factory((name) => {
    requested.push(name);
    assert.equal(name, 'react');
    return React;
  });
  return { definition, exports, requested };
}

test('client is valid JavaScript and registers the public module id with React', () => {
  const { definition, exports, requested } = loadModule();
  assert.equal(definition.id, 'dsh-reading-comfort');
  assert.deepEqual(requested, ['react']);
  assert.deepEqual([...exports.inject], ['slots', 'theme', 'locale']);
  assert.equal(typeof exports.apply, 'function');
});

test('apply without a browser document is a safe no-op', () => {
  const { exports } = loadModule();
  assert.doesNotThrow(() => exports.apply({ get() { throw new Error('must not resolve services without a DOM'); } }));
});

test('renaming preserves existing local preference keys', () => {
  for (const key of [
    'dsh.eye-comfort.preset.v1',
    'dsh.eye-comfort.text-override.v1',
    'dsh.eye-comfort.market-size.v1',
    'dsh.eye-comfort.page-sizes.v1',
  ]) assert.ok(source.includes(`'${key}'`), key);
});

test('client has no network APIs or dynamic code evaluation', () => {
  for (const pattern of [
    /\bfetch\s*\(/,
    /\bXMLHttpRequest\b/,
    /\bWebSocket\b/,
    /\bsendBeacon\b/,
    /\beval\s*\(/,
    /\bnew\s+Function\b/,
  ]) assert.doesNotMatch(source, pattern);
});
