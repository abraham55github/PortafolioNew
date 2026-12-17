// Checks the prerendered build output. Run after `npm run build`: `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
const [head, body] = html.split('</head>');

test('prerendered sections and critical CSS are in the HTML', () => {
  for (const id of ['top', 'projects', 'experience', 'stack', 'aboutMe', 'contact']) {
    assert.ok(body.includes(`id="${id}"`), `missing section #${id}`);
  }
  assert.match(head, /<style data-emotion="css /);
  assert.ok(!html.includes('<div id="root"></div>'), 'root placeholder left empty');
  assert.ok(!existsSync(new URL('../dist-ssr', import.meta.url)), 'dist-ssr not cleaned up');
});

test('social sharing tags use the large OG image', () => {
  assert.match(head, /name="twitter:card" content="summary_large_image"/);
  assert.match(head, /property="og:image" content="https:\/\/aotero\.dev\/og-image\.jpg"/);
});

test('JSON-LD Person and Spanish h1 are present', () => {
  const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(ld.jobTitle, 'Ingeniero de Software');
  assert.equal(ld.worksFor.name, 'BlueCore');
  assert.equal(ld.address.addressCountry, 'PA');
  assert.ok(ld.knowsAbout.includes('Quarkus'));
  assert.ok(ld.name && ld.url && ld.email && ld.sameAs.length === 2);
  assert.match(body, /<h1[^>]*>Abraham Otero<span[^>]*>Desarrollador full-stack<\/span><\/h1>/);
});

test('hero image loads eagerly with intrinsic size', () => {
  const img = body.match(/<img[^>]*sacofoto[^>]*>/)[0];
  for (const attr of ['width="515"', 'height="485"', 'loading="eager"', 'fetchpriority="high"']) {
    assert.ok(img.includes(attr), attr);
  }
});
