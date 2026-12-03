const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const { test } = require('node:test');

const directory = join(__dirname, '..');
const file = name => readFileSync(join(directory, name));
const deployment = 'https://example.github.io/elan/';

test('mobile package supports installation under a repository path', () => {
  const manifest = JSON.parse(file('app.webmanifest'));
  assert.equal(manifest.name, 'Élan 20');
  assert.equal(manifest.short_name, 'Élan');
  assert.equal(new URL(manifest.start_url, deployment).href, deployment);
  assert.equal(new URL(manifest.scope, deployment).href, deployment);
  assert.equal(manifest.display, 'standalone');
  const html = file('index.html').toString();
  assert.match(file('js/offline.js').toString(), /serviceWorker\.register\('\.\/sw\.js'\)/);
  assert.match(file('sw.js').toString(), /js\/page-navigation\.js/);
  assert.match(html, /href="\.\/apple-touch-icon.png"/);
  assert.doesNotMatch(html, /<script>/);
  const scriptPaths = [...html.matchAll(/<script defer src="\.\/(js\/[^"]+)"/g)];
  assert.ok(scriptPaths.length > 10);
  for (const [, path] of scriptPaths) assert.ok(file(path).length);
  for (const {src, sizes} of [...manifest.icons, {src:'apple-touch-icon.png', sizes:'180x180'}]) {
    const png = file(src);
    assert.equal(png.subarray(12, 16).toString(), 'IHDR');
    assert.equal(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`, sizes);
  }
});

test('worker precaches assets, opens offline, and leaves other sites alone', async () => {
  let online = true;
  let claimed = false;
  const listeners = {};
  const oldRelated = 'ufar-mobile:' + deployment + ':old';
  const unrelated = 'ufar-mobile:https://example.github.io/other/:old';
  const stores = new Map([[oldRelated, new Map()], [unrelated, new Map()]]);
  const self = {
    registration: {scope: deployment},
    addEventListener: (name, handler) => { listeners[name] = handler; },
    skipWaiting: async () => {},
    clients: {claim: async () => { claimed = true; }},
  };
  const caches = {
    keys: async () => [...stores.keys()],
    delete: async key => stores.delete(key),
    open: async key => {
      if (!stores.has(key)) stores.set(key, new Map());
      const store = stores.get(key);
      return {
        addAll: async requests => {
          for (const {url} of requests) {
            assert.ok(url.startsWith(deployment));
            store.set(url, new Response(file(url.slice(deployment.length))));
          }
        },
        match: async url => store.get(url)?.clone(),
      };
    },
  };
  const fetch = async () => {
    if (!online) throw new Error('disconnected');
    return new Response('online');
  };
  runInNewContext(file('sw.js').toString(), {self, caches, fetch, URL, Request, Response});
  const lifecycle = async name => {
    let work;
    listeners[name]({waitUntil: promise => { work = promise; }});
    await work;
  };
  const request = (url, mode = 'navigate') => {
    let response;
    listeners.fetch({request: {url, mode, method:'GET'}, respondWith: value => { response = value; }});
    return response;
  };
  await lifecycle('install');
  await lifecycle('activate');
  assert.equal(claimed, true);
  assert.equal(stores.has(oldRelated), false);
  assert.equal(stores.has(unrelated), true);
  assert.equal(await (await request(deployment)).text(), 'online');
  online = false;
  assert.match(await (await request(deployment)).text(), /id="planner-title"/);
  assert.match(await (await request(deployment + 'index.html?open=1')).text(), /id="planner-title"/);
  assert.equal((await request(deployment + 'icon-192.png', 'no-cors')).status, 200);
  assert.match(await (await request(deployment + 'js/app.js', 'no-cors')).text(), /function render\(/);
  assert.match(await (await request(deployment + 'style.css', 'no-cors')).text(), /\.year-switch/);
  assert.equal(request('https://elsewhere.example/'), undefined);
  assert.equal(request('https://example.github.io/other/'), undefined);
});


test('accessible navigation and responsive interface refinements are present', () => {
  const html = file('index.html').toString();
  const css = file('style.css').toString();
  const translations = file('js/translations.js').toString();
  assert.match(html, /class="skip-link"/);
  assert.match(html, /id="quick-nav"/);
  assert.match(html, /class="planner-intro"/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-contrast: more/);
  assert.match(css, /forced-colors: active/);
  assert.match(css, /max-width: 510px/);
  for (const key of ['93', '95', '96']) assert.match(translations, new RegExp('"' + key + '"\\s*:'));
});


test('six-year tabbed percentage gradebook supports editable blocks and subjects', () => {
  const html = file('index.html').toString();
  const js = file('js/multi-year-gpa.js').toString();
  const core = file('js/weighted-gpa-core.js').toString();
  const worker = file('sw.js').toString();
  assert.match(html, /id="course-tabs" class="course-tabs" role="tablist"/);
  assert.match(html, /id="all-years-average"/);
  assert.match(html, /id="selected-year-average"/);
  assert.match(html, /id="add-gradebook-block"/);
  assert.match(html, /id="gradebook-blocks"/);
  assert.match(html, /src="\.\/js\/weighted-gpa-core\.js"/);
  assert.match(js, /ufar-flexible-gradebook-v1/);
  assert.match(js, /t\(97 \+ year\)/);
  assert.match(js, /min = '1'/);
  assert.match(js, /max = '10'/);
  assert.match(js, /min = '0'/);
  assert.match(js, /max = '100'/);
  assert.match(js, /function updateGradebookOutputs/);
  assert.match(core, /Number\(subject\.percentage\) \* Number\(subject\.credits\)/);
  assert.match(worker, /js\/weighted-gpa-core\.js/);
  for (const key of Array.from({length:16}, (_, index) => String(115 + index))) {
    assert.match(file('js/translations.js').toString(), new RegExp('"' + key + '"\\s*:'));
  }
});
