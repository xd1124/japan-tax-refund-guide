import test from 'node:test';
import assert from 'node:assert/strict';
import { boot } from './helpers.mjs';
import { providers } from '../data/providers.js';
import { refundSummaries } from '../data/refund-details.js';

for (const key of Object.keys(providers)) {
  test(`${key}: 기존 등록 선택 보존 및 통합 수령 화면 왕복`, () => {
    const { document: d, click, window: w } = boot({ hash: '#afterbuy' });
    click('[data-shopping-stage="after"]');
    click(`[data-registration="${key}"]`);
    assert(d.getElementById('shopping-provider-registration').textContent.includes(refundSummaries[key].apply));
    for (let round = 0; round < 2; round++) {
      click('#shopping-provider-registration .refund-jump');
      assert.equal(d.querySelector('.page.on').id, 'beforehome');
      assert.equal(w.lastScroll.top, 0);
      assert.equal(d.querySelectorAll('[data-refund-provider]').length, 0);
      const receive = d.getElementById('beforehome-content');
      for (const data of Object.values(refundSummaries)) {
        assert(receive.textContent.includes(data.apply));
        assert(receive.textContent.includes(data.withdraw));
        assert(receive.textContent.includes(data.officialTiming));
      }
      assert.doesNotMatch(receive.innerHTML, /reddit|goldenori|tistory|후기 원문/i);
      click('[data-tabs="beforehome"] [data-tab="airport"]');
      click('[data-tabs="beforehome"] [data-tab="receive"]');
      click('#beforehome-content .refund-jump');
      assert.equal(d.querySelector('.page.on').id, 'afterbuy');
      assert.equal(d.getElementById('shopping-after').hidden, false);
      assert(d.querySelector(`[data-registration="${key}"]`).classList.contains('active'));
    }
  });
}

test('후기와 공식 기간 분리, 고정 출금 마감 오해 방지, 보조 검색 1개', () => {
  const { document: d, click } = boot({ hash: '#beforehome' });
  click('[data-tab="receive"]');
  const panel = d.getElementById('beforehome-content');
  assert.match(panel.textContent, /1주 이내 수령 사례 다수/);
  assert.match(panel.textContent, /전체 이용자의 비율이나 평균을 뜻하지 않/);
  assert.match(panel.textContent, /구매 다음 날부터 180일/);
  assert.match(panel.textContent, /구매일부터 200일/);
  assert.match(panel.textContent, /고정 출금 마감은 아닙니다/);
  assert.match(panel.textContent, /송금 후: 계좌 1~5영업일/);
  assert.match(panel.textContent, /2026.11.17/);
  assert.match(panel.textContent, /2026.12.09 확인/);
  assert.doesNotMatch(panel.textContent, /3~5일|약 1개월 내 지급 목표|수속 권장/);
  assert.equal(panel.querySelectorAll('details[open]').length, 0);
  assert.equal(panel.querySelectorAll('[data-route="stores"]').length, 1);
  assert(panel.querySelector('a[href="https://mcc.globalblue.com/searchTransaction"]'));
  click('#beforehome-content [data-route="stores"]');
  assert.equal(d.querySelector('.page.on').id, 'stores');
});

test('공식 재검증 수치·검토 범위가 업체 상세와 수령 안내에 일관되게 표시된다', () => {
  const { document: d, click, app } = boot({ hash: '#services' });
  click('[data-tabs="provider"] [data-tab="pie"]');
  assert.match(d.getElementById('provider-content').textContent, /0\.28~0\.36%/);
  assert.doesNotMatch(d.getElementById('provider-content').textContent, /0\.32%/);
  for (const key of Object.keys(providers)) {
    click(`[data-tabs="provider"] [data-tab="${key}"]`);
    assert.match(d.getElementById('provider-content').querySelector('.source-reviewed').textContent, /2026\.12\.09/);
    assert(d.getElementById('provider-content').textContent.includes(refundSummaries[key].reviewScope));
  }
  app.navigation.navigate('beforehome');
  click('[data-tab="receive"]');
  const panel = d.getElementById('beforehome-content');
  const rows = [...panel.querySelectorAll('.refund-company')];
  const ocean = rows.find(row => row.querySelector('h4').textContent === 'OceanRefund');
  assert.match(ocean.textContent, /출금 신청한 뒤 약 2~4주/);
  const globalBlue = rows.find(row => row.querySelector('h4').textContent === 'Global Blue');
  assert.match(globalBlue.textContent, /일본 공통 신청 기한·지급 기간은 여전히 미확인/);
  const delay = [...panel.querySelectorAll('details')].find(node => node.querySelector('summary').textContent.startsWith('PIE VAT 지급 지연'));
  assert.match(delay.querySelector('summary').textContent, /2026\.11\.17/);
  assert.match(delay.textContent, /2026\.12\.09 확인/);
  assert.match(delay.textContent, /12월 신청분의 예상 일정이 없습니다/);
  assert.match(panel.textContent, /JPrefund 공항 현금 수령 한도는 1회 여행 합계 10만 엔/);
  assert.match(d.querySelector('[data-cash-content] .source-reviewed').textContent, /2026\.12\.09/);
  click('[data-cash-service="self"]');
  assert.match(d.querySelector('[data-cash-content] .source-reviewed').textContent, /2026\.12\.09/);
});

test('Cash Japan 10개 터미널의 시간·위치·유인 여부와 서비스 전환', () => {
  const { document: d, click, input } = boot({ hash: '#beforehome' });
  click('[data-tab="receive"]');
  const cases = [
    ['nrt','T1','3층','06:00~23:00',false], ['nrt','T2','3층','06:00~23:00',false], ['nrt','T3','3층','06:00~22:00',true],
    ['kix','T1','3층','07:00~24:00',true], ['kix','T2','1층','24시간',false], ['ukb','T2','1층','06:00~24:00',false],
    ['fuk','국제선','3층','07:00~21:00',true], ['cts','국제선','3층','07:00~19:30',false],
    ['ngo','T1','3층','07:00~22:15',true], ['ngo','T2','2층','24시간',false],
  ];
  for (const [airport, terminal, floor, hours, staffed] of cases) {
    input('#cash-airport', airport, 'change');
    input('#cash-terminal', terminal, 'change');
    const result = d.querySelector('.cash-location').textContent;
    for (const text of [terminal, floor, hours, staffed ? '1인 최대 200만 엔 · 업체별 상이' : '초과 수령 불가']) assert(result.includes(text), result);
  }
  click('[data-cash-service="self"]');
  assert.equal(d.querySelector('[data-cash-service="self"]').getAttribute('aria-pressed'), 'true');
  assert.match(d.querySelector('.cash-location').textContent, /06:45~다음 날 01:30/);
  assert.equal(d.querySelectorAll('#cash-airport option').length, 3);
  input('#cash-airport', 'nrt', 'change');
  assert.match(d.querySelector('.cash-location').textContent, /4층 · 보안검색 전/);
  input('#cash-terminal', 'T2', 'change');
  assert.match(d.querySelector('.cash-location').textContent, /본관 3층/);
  input('#cash-airport', 'oka', 'change');
  assert.match(d.querySelector('.cash-location').textContent, /06:45~21:30/);
  assert.equal(d.getElementById('cash-terminal').value, '국제선');
  click('[data-cash-service="cashjapan"]');
  assert.equal(d.getElementById('cash-airport').value, 'ngo');
  assert.equal(d.getElementById('cash-terminal').value, 'T2');
  input('#cash-airport', 'fuk', 'change');
  assert.equal(d.getElementById('cash-terminal').value, '국제선');
  assert.match(d.querySelector('[data-cash-content]').textContent, /지정한 금액의 10%/);
  click('[data-cash-service="self"]');
  assert.match(d.querySelector('[data-cash-content]').textContent, /세전 구매금액의 1.1%/);
  assert.match(d.querySelector('[data-cash-content]').textContent, /100엔 미만 끝자리/);
});
