import { readSaved, writeSaved } from './storage.js?v=6db153478ffc';
export function initBeginner(document, window, storage, navigation, guideView) {
  const dialog = document.getElementById('beginner-dialog');
  const opener = document.getElementById('beginner-open');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const key = 'tax-refund-beginner-v2026-11';
  const never = document.getElementById('beginner-never');
  const close = () => dialog.close();
  function open() {
    if (dialog.open) return;
    never.checked = readSaved(storage, key, '') === 'never';
    dialog.showModal();
    dialog.querySelector('.beginner-body').scrollTop = 0;
    document.getElementById('beginner-close').focus();
  }
  opener.addEventListener('click', open);
  document.getElementById('beginner-close').addEventListener('click', close);
  document.getElementById('beginner-done').addEventListener('click', close);
  dialog.addEventListener('close', () => {
    writeSaved(storage, key, never.checked ? 'never' : 'seen');
    if (document.getElementById('home').classList.contains('on')) opener.focus();
  });
  dialog.addEventListener('click', event => {
    const target = event.target.closest('[data-beginner-target]')?.dataset.beginnerTarget;
    if (!target) return;
    close();
    if (target === 'shopping') { guideView.showShopping(); navigation.navigate('afterbuy'); }
    if (target === 'stores') navigation.navigate('stores');
    if (target === 'register') { guideView.showRegistration(); navigation.navigate('afterbuy'); }
    if (target === 'airport') { guideView.showAirport(); navigation.navigate('beforehome'); }
    if (target === 'receive') { guideView.showReceive(); navigation.navigate('beforehome'); }
    document.querySelector('.page.on h1')?.setAttribute('tabindex', '-1');
    document.querySelector('.page.on h1')?.focus();
  });
  if (!window.location.hash.slice(1) && !readSaved(storage, key, '')) open();
}
