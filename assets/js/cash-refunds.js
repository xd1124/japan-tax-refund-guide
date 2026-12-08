import { cashRefundServices } from '../../data/cash-refunds.js?v=46645d94895d';
import { element, externalLink } from './dom.js?v=46645d94895d';

export function renderCashRefunds(document, container) {
  const choices = container.querySelector('[data-cash-services]');
  const content = container.querySelector('[data-cash-content]');
  // Remember choices per service without mixing terminals between airports.
  const selected = new Map();
  function render(key) {
    const service = cashRefundServices[key];
    for (const button of choices.querySelectorAll('button')) {
      const active = button.dataset.cashService === key;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    }
    content.replaceChildren(element(document, 'h4', '', service.name));
    content.append(element(document, 'p', 'cash-supported', '지원 업체 · ' + service.providers));
    const filters = element(document, 'div', 'cash-filters');
    function selectField(id, label) {
      const field = element(document, 'div', 'field');
      const caption = element(document, 'label', '', label);
      caption.htmlFor = id;
      const select = element(document, 'select');
      select.id = id;
      field.append(caption, select);
      filters.append(field);
      return select;
    }
    const airport = selectField('cash-airport', '출국 공항');
    const terminal = selectField('cash-terminal', '이용 터미널');
    for (const item of service.airports) {
      const option = element(document, 'option', '', item.name);
      option.value = item.id;
      airport.append(option);
    }
    const result = element(document, 'div', 'cash-location');
    result.setAttribute('aria-live', 'polite');
    function showTerminal() {
      const place = service.airports.find(item => item.id === airport.value);
      const item = place.terminals.find(item => item.name === terminal.value);
      selected.set(key, { airport: place.id, terminal: item.name });
      result.replaceChildren(element(document, 'h4', '', place.name + ' · ' + item.name));
      const grid = element(document, 'dl', 'cash-facts');
      for (const [label, value] of [
        ['위치', item.location], ['운영시간', item.hours + ' (일본 현지 시간)'],
        ['수령 방식', item.staffed ? '무인 키오스크 + 유인 창구' : '무인 키오스크 · 유인 창구 없음'],
        ['환급 한도', key === 'cashjapan' ? (item.staffed ? '키오스크 10만 엔 / 유인 1인 최대 200만 엔 · 업체별 상이' : '최대 10만 엔 · 초과 수령 불가') : '최대 100만 엔 · 업체별 더 낮은 한도 가능'],
      ]) grid.append(element(document, 'dt', '', label), element(document, 'dd', '', value));
      result.append(grid);
    }
    function showAirport(savedTerminal) {
      const place = service.airports.find(item => item.id === airport.value);
      terminal.replaceChildren();
      for (const item of place.terminals) {
        const option = element(document, 'option', '', item.name);
        option.value = item.name;
        terminal.append(option);
      }
      terminal.value = place.terminals.some(item => item.name === savedTerminal) ? savedTerminal : place.terminals[0].name;
      showTerminal();
    }
    airport.value = selected.get(key)?.airport || service.airports[0].id;
    airport.addEventListener('change', () => showAirport());
    terminal.addEventListener('change', showTerminal);
    content.append(filters, result);
    showAirport(selected.get(key)?.terminal);
    const detail = element(document, 'details', 'refund-disclosure');
    detail.append(element(document, 'summary', '', '수수료·한도·이용 조건'));
    for (const [label, value] of [['수수료', service.fee], ['한도', service.limit], ['이용 전 확인', service.eligibility], ['유의사항', service.note]]) {
      const p = element(document, 'p');
      p.append(element(document, 'b', '', label + ' · '), document.createTextNode(value));
      detail.append(p);
    }
    const links = element(document, 'div', 'source-list');
    for (const [label, url] of service.sources) links.append(externalLink(document, label, url, 'source-link'));
    detail.append(links);
    content.append(detail, element(document, 'p', 'notice source-reviewed', `공식 안내 확인: ${service.verifiedAt.replaceAll('-', '.')} · 위치·운영시간은 변경될 수 있어요. 출국 전에 공식 안내를 확인하세요.`));
  }
  for (const [key, service] of Object.entries(cashRefundServices)) {
    const button = element(document, 'button', '', service.name);
    button.type = 'button';
    button.dataset.cashService = key;
    choices.append(button);
  }
  choices.addEventListener('click', event => {
    const key = event.target.closest('[data-cash-service]')?.dataset.cashService;
    if (key) render(key);
  });
  render('cashjapan');
}
