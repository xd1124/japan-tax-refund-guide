// Review-only overlay. The application's files and business logic are reused unchanged.
const frame = document.getElementById('review-frame');
frame.addEventListener('load', () => {
  const doc = frame.contentDocument;
  const page = doc?.getElementById('before');
  if (!page) return;
  page.replaceChildren(document.getElementById('before-proposal').content.cloneNode(true));
  const style = doc.createElement('link');
  style.rel = 'stylesheet';
  style.href = new URL('preview.css', location.href).href;
  doc.head.append(style);
  page.addEventListener('click', event => {
    if (event.target.closest('[data-before-shopping]')) {
      doc.querySelector('#shopping-stage-tabs [data-shopping-stage="before"]').click();
    }
  });
  page.querySelector('h1').setAttribute('tabindex', '-1');
  page.querySelector('h1').focus({ preventScroll: true });
});
frame.src = new URL('../../../../index.html#before', location.href).href;
