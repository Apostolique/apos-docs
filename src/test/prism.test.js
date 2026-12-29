const assert = require('node:assert/strict');
const test = require('node:test');
const md = require('markdown-it')().use(require('../_plugins/prism'));

function render(info) {
  return md.render(['```' + info, 'fn example() {}', '```'].join('\n'));
}

test('a custom label changes only the displayed language', () => {
  const rust = render('rust');
  assert.match(rust, /class="token keyword keyword-fn"/);
  assert.equal(render('rust : other'), rust.replace('lang="rust"', 'lang="other"'));
});

test('labels preserve line options and escape attribute values', () => {
  const html = render('rust : Part 1: "Setup" & run {lineStart:42}');
  assert.match(html, /lang="Part 1: &quot;Setup&quot; &amp; run"/);
  assert.match(html, /counter-reset: linenumber 41/);
});
