import test from "node:test";
import assert from "node:assert/strict";
import { boot } from "./helpers.mjs";

test("확정한 세 분류·아홉 메뉴와 이름 있는 아이콘 버튼", () => {
  const { document: d } = boot();
  assert.deepEqual([...d.querySelectorAll('.menu-group h2')].map(e => e.textContent),
    ['지금 필요한 안내', '자주 쓰는 도구', '더 보기']);
  assert.equal(d.querySelectorAll('.menu-item').length, 9);
  const toggle = d.getElementById('site-menu-toggle');
  assert.equal(toggle.textContent.trim(), '');
  assert.equal(toggle.getAttribute('aria-label'), '전체 메뉴 열기');
  assert.equal(toggle.getAttribute('aria-controls'), 'site-menu');
  assert(d.getElementById('site-menu-close').getAttribute('aria-label'));
});

test("닫을 때 스크롤 복구, 목적지 선택 시 잠금 해제 후 상단 이동", () => {
  const { document: d, window: w, click } = boot();
  w.scrollY = 350;
  click('#site-menu-toggle');
  assert(d.body.classList.contains('menu-open'));
  assert.equal(d.body.style.top, '-350px');
  assert.equal(d.getElementById('site-menu-toggle').getAttribute('aria-label'), '전체 메뉴 닫기');
  click('#site-menu-close');
  assert(!d.body.classList.contains('menu-open'));
  assert.equal(w.lastScroll.top, 350);
  click('#site-menu-toggle');
  click('#site-menu [data-route="faq"]');
  assert(!d.documentElement.classList.contains('menu-open'));
  assert.equal(w.lastScroll.top, 0);
  assert.equal(d.querySelectorAll('.menu-item[aria-current="page"]').length, 1);
  assert.equal(d.querySelector('.menu-item[aria-current="page"]').dataset.route, 'faq');
});

test("메뉴에서 출처·업데이트를 열어도 모달·스크롤 잠금이 중첩되지 않음", () => {
  const { document: d, click } = boot({ hash: '#stores' });
  for (const [button, dialog, close] of [
    ['#site-menu-sources', '#beginner-dialog', '#beginner-close'],
    ['#changelog-open', '#changelog-dialog', '#changelog-close'],
  ]) {
    click('#site-menu-toggle');
    click(button);
    assert.equal(d.getElementById('site-menu').open, false);
    assert.equal(d.querySelector(dialog).open, true);
    assert(!d.body.classList.contains('menu-open'));
    click(close);
    assert.equal(d.querySelector('.page.on').id, 'stores');
  }
  assert.equal(d.querySelector('.beginner-source').getAttribute('tabindex'), '-1');
});

test("배경 클릭은 시작·종료가 모두 배경인 경우만 닫음, native cancel 지원", () => {
  const { document: d, domWindow, click } = boot();
  const menu = d.getElementById('site-menu');
  menu.getBoundingClientRect = () => ({ left: 20, right: 390, top: 73, bottom: 844 });
  const event = (type, x) => {
    const e = new domWindow.Event(type, { bubbles: true, cancelable: true });
    e.clientX = x; e.clientY = 200; menu.dispatchEvent(e);
  };
  click('#site-menu-toggle');
  event('pointerdown', 200); event('click', 0);
  assert(menu.open, '메뉴 내부에서 시작한 드래그는 배경 닫기로 처리하지 않음');
  event('pointerdown', 0); event('click', 0);
  assert.equal(menu.open, false);
  click('#site-menu-toggle');
  const cancel = new domWindow.Event('cancel', { cancelable: true });
  menu.dispatchEvent(cancel);
  assert(cancel.defaultPrevented);
  assert.equal(menu.open, false);
  assert(!d.body.classList.contains('menu-open'));
});

test("해시 이동 시 메뉴가 닫히고 기존 검색 상태를 유지", () => {
  const { document: d, window: w, input, click } = boot({ hash: '#stores' });
  input('#store-query', '다이소');
  input('#store-region', '나고야', 'change');
  click('#site-menu-toggle');
  w.location.hash = '#before'; w.dispatch('hashchange');
  assert.equal(d.getElementById('site-menu').open, false);
  w.location.hash = '#stores'; w.dispatch('hashchange');
  assert.equal(d.getElementById('store-query').value, '다이소');
  assert.equal(d.getElementById('store-region').value, '나고야');
  assert.equal(d.querySelectorAll('#store-results .store-item').length, 6);
});
