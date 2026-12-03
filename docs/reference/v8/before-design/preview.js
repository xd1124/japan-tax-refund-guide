// Review-only document: reuse the app without embedding another page in a frame.
const bar = document.querySelector('.review-bar');
const fallback = document.getElementById('review-fallback');
const proposal = document.getElementById('before-proposal').content.cloneNode(true);
const sourceURL = new URL('../../../../index.html', import.meta.url);

async function startPreview() {
  const response = await fetch(sourceURL);
  if (!response.ok) throw new Error(`App document: HTTP ${response.status}`);
  const source = new DOMParser().parseFromString(await response.text(), 'text/html');
  const before = source.getElementById('before');
  const module = source.querySelector('script[type="module"][src]');
  if (!before || !module) throw new Error('App document unavailable');
  const moduleURL = new URL(module.getAttribute('src'), sourceURL).href;
  source.querySelectorAll('script').forEach(node => node.remove());
  before.replaceChildren(proposal);

  // Keep review links local to this folder, then give static and dynamically
  // generated app assets the same base URL as the unchanged application.
  for (const root of [bar, fallback]) {
    for (const node of root.querySelectorAll('[href], [src]')) {
      for (const attribute of ['href', 'src']) {
        const value = node.getAttribute(attribute);
        if (value) node.setAttribute(attribute, new URL(value, import.meta.url).href);
      }
    }
  }
  const base = document.createElement('base');
  base.href = new URL('.', sourceURL).href;
  document.head.prepend(base);
  const styles = [...source.querySelectorAll('link[rel="stylesheet"]')]
    .map(node => new URL(node.getAttribute('href'), sourceURL).href);
  styles.push(new URL('preview.css', import.meta.url).href);
  await Promise.all(styles.map(href => new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.onload = resolve;
    link.onerror = () => reject(new Error('Preview stylesheet unavailable'));
    document.head.append(link);
  })));

  if (!location.hash) history.replaceState(null, '', '#before');
  document.body.replaceChildren(bar, ...source.body.childNodes);
  document.getElementById('before').addEventListener('click', event => {
    if (event.target.closest('[data-before-shopping]'))
      document.querySelector('#shopping-stage-tabs [data-shopping-stage="before"]').click();
  });
  await import(moduleURL);
}

startPreview().catch(error => {
  console.error('Review preview unavailable:', error.message);
  document.body.replaceChildren(bar, fallback);
  document.getElementById('review-status').textContent =
    '직접 조작 시안을 불러오지 못했어요. 아래 이미지로 설계안을 확인해 주세요.';
});
