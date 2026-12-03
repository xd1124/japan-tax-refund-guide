import { readSaved, writeSaved } from './storage.js?v=bc25bc4a83a6';
export function initBeginner(document, window, storage, navigation, guideView) {
  const dialog = document.getElementById('beginner-dialog');
  const opener = document.getElementById('beginner-open');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const key = 'tax-refund-beginner-v2026-11';
  const close = () => dialog.close();
  function open() {
    if (dialog.open) return;
    dialog.showModal();
    dialog.querySelector('.beginner-body').scrollTop = 0;
    document.getElementById('beginner-close').focus();
  }
  opener.addEventListener('click', open);
  document.getElementById('beginner-close').addEventListener('click', close);
  document.getElementById('beginner-done').addEventListener('click', close);
  dialog.addEventListener('close', () => {
    // Preserve the previous preference; opening is now always explicit.
    if (readSaved(storage, key, '') !== 'never') writeSaved(storage, key, 'seen');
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
}
