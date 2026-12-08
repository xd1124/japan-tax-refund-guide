import test from "node:test";
import assert from "node:assert/strict";
import { boot } from "./helpers.mjs";

test("두 도구·세 단계 카드·환급금 확인이 기존 화면의 정확한 하위 상태로 반복 이동", () => {
  const { document: d, click } = boot();
  const cases = [
    ['.home-tools [data-route="summary"]', 'summary'],
    ['.home-tools [data-route="stores"]', 'stores'],
    ['.home-stage[data-route="before"]', 'before'],
    ['[data-guide-view="shopping"]', 'afterbuy', '#shopping-before'],
    ['[data-guide-view="receive"]', 'beforehome', '[data-tab="receive"].active'],
    ['[data-guide-view="airport"]', 'beforehome', '[data-tab="airport"].active'],
  ];
  assert.equal(d.querySelectorAll('.home-tools button').length, 2);
  assert.equal(d.querySelectorAll('.home-stage').length, 3);
  assert.equal(d.querySelectorAll('.home-refund').length, 1);
  for (let repeat = 0; repeat < 2; repeat++) {
    for (const [trigger, page, visible] of cases) {
      click('.logo-home');
      click(trigger);
      assert.equal(d.querySelector('.page.on').id, page);
      if (visible) {
        assert(d.querySelector(visible));
        assert.equal(d.querySelector(visible).hidden, false);
      }
    }
  }
});

test("쇼핑 카드에서 구매 조건과 QR 등록 모두 접근하고 재진입하면 구매 조건을 표시", () => {
  const { document: d, click } = boot();
  click('.home-stage[data-guide-view="shopping"]');
  assert.equal(d.getElementById('shopping-before').hidden, false);
  click('#shopping-stage-tabs [data-shopping-stage="after"]');
  assert.equal(d.getElementById('shopping-after').hidden, false);
  assert.match(d.getElementById('shopping-after').textContent, /등록/);
  click('.logo-home');
  click('.home-stage[data-guide-view="shopping"]');
  assert.equal(d.getElementById('shopping-before').hidden, false);
  assert.equal(d.getElementById('shopping-after').hidden, true);
  click('#shopping-registration-open');
  assert.equal(d.getElementById('shopping-after').hidden, false);
});

test("모달 메뉴의 모든 기존 목적지와 업데이트 접근, 선택 시 닫힘", () => {
  const { document: d, click } = boot();
  const menu = d.getElementById('site-menu');
  const toggle = d.getElementById('site-menu-toggle');
  assert.equal(menu.open, false);
  for (const page of ['home', 'before', 'afterbuy', 'beforehome', 'summary', 'stores', 'faq', 'checklist', 'services']) {
    click('#site-menu-toggle');
    assert.equal(toggle.getAttribute('aria-expanded'), 'true');
    click(`#site-menu [data-route="${page}"]`);
    assert.equal(d.querySelector('.page.on').id, page);
    assert.equal(menu.open, false);
    assert.equal(toggle.getAttribute('aria-expanded'), 'false');
    assert.equal(d.querySelector(`#site-menu [data-route="${page}"]`).getAttribute('aria-current'), 'page');
  }
  click('#site-menu-toggle');
  click('#changelog-open');
  assert.equal(d.getElementById('changelog-dialog').open, true);
  click('#changelog-close');
  assert.equal(menu.open, false, '업데이트 대화상자로 이동할 때 메뉴는 닫힘');
});

test("키보드 Escape로 메뉴를 닫고 토글 상태 복원", () => {
  const { document: d, domWindow, click } = boot();
  click('#site-menu-toggle');
  const escape = new domWindow.Event('keydown', { bubbles: true });
  escape.key = 'Escape';
  d.getElementById('site-menu').dispatchEvent(escape);
  assert.equal(d.getElementById('site-menu').open, false);
  assert.equal(d.getElementById('site-menu-toggle').getAttribute('aria-expanded'), 'false');
});

test("제도 확인일 범위와 가이드 본문·공식 출처 보존", () => {
  const { document: d, click } = boot();
  const verified = d.querySelector('.home-verified');
  assert.match(verified.textContent, /제도 변경 안내 확인/);
  assert.match(verified.textContent, /항목별로 달라요/);
  assert.equal(verified.querySelector('time').getAttribute('datetime'), '2026-12-09');
  assert(!d.getElementById('beginner-dialog').open);
  click('#beginner-open');
  assert.equal(d.querySelectorAll('.beginner-flow li').length, 4);
  assert.equal(d.querySelectorAll('#beginner-dialog table tbody tr').length, 6);
  assert(d.querySelector('.reform-background'));
  assert(d.querySelector('.beginner-rules'));
  assert(d.querySelector('.beginner-source a'));
  click('#beginner-close');
  assert.equal(d.getElementById('beginner-dialog').open, false);
});
