undefined
// Exercise the server-rendered link tree, including closed disclosures, against actual SSG output.
const navRoutes = new Set();
for (const route of ['/', '/ar', '/guides']) {
  const $ = read(route);
  const nav = $('header[data-premium-chrome="header"] nav.kc-main');
  assert.equal(nav.length, 1, route + ' main navigation');
  assert.equal(nav.find('[data-top]').length, route === '/guides' ? 5 : 7, route + ' primary items');
  const seen = new Set();
  nav.find('button[aria-controls]').each((_, button) => {
    const id = $(button).attr('aria-controls');
    const panel = nav.find('#' + id);
    assert.equal(panel.length, 1, route + ' panel ' + id);
    assert.equal(panel.attr('aria-hidden'), 'true');
    assert.ok(panel.find('a[href]').length, id + ' missing crawlable links');
  });
  $('header[data-premium-chrome="header"] a').each((_, anchor) => {
    const href = $(anchor).attr('href');
    if (href?.startsWith('tel:')) return;
    assert.match(href, /^\/(?!\/)/, route + ' invalid header href');
    if ($(anchor).closest('nav').length) {
      assert.ok(!seen.has(href), route + ' duplicate menu link ' + href);
      seen.add(href);
    }
    const url = new URL(href, host);
    navRoutes.add(url.pathname);
    if (url.hash) assert.ok(read(url.pathname)('[id="' + url.hash.slice(1) + '"]').length, href);
  });
}
for (const route of navRoutes) {
  const destination = read(route);
  assert.ok(destination('main').length, route + ' has no page content');
}
console.log('Verified header links to ' + navRoutes.size + ' prerendered routes.');
