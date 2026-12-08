import { refundSummaries, pieDelayNotice } from '../../data/refund-details.js?v=7fb3b6ef85e5';
import { element, externalLink } from './dom.js?v=7fb3b6ef85e5';
import { renderCashRefunds } from './cash-refunds.js?v=7fb3b6ef85e5';

export function renderRefundReceive(document, panel, providers, openRegistration) {
  const section = element(document, 'div', 'refund-receive');
  const disclosure = (title, parent = section) => {
    const details = element(document, 'details', 'refund-disclosure');
    details.append(element(document, 'summary', '', title));
    parent.append(details);
    return details;
  };
  const hero = element(document, 'div', 'refund-experience');
  hero.append(element(document, 'p', 'refund-eyebrow', '여행자 후기 참고'), element(document, 'h2', '', '1주 이내 수령 사례 다수'),
    element(document, 'p', '', '빠르면 출국 당일 수령한 사례도 있어요. 업체·매장·수령 수단에 따라 몇 주~2개월 이상 걸릴 수도 있습니다.'),
    element(document, 'p', 'notice', '개인 경험을 모은 참고 정보입니다. 전체 이용자의 비율이나 평균을 뜻하지 않으며, 지급 기간을 보장하지 않습니다.'));
  section.append(element(document, 'h2', '', '돈은 언제 들어오나요?'), hero);
  const official = disclosure('업체별 공식 지급 기간 펼쳐보기');
  official.append(element(document, 'p', 'notice', '기간을 세는 시작점이 서로 달라요. 매장 처리·업체 송금·카드사 반영을 구분해서 확인하세요.'));
  for (const [key, data] of Object.entries(refundSummaries)) {
    if (!providers[key]) continue;
    const row = element(document, 'div', 'refund-company');
    row.append(element(document, 'h4', '', providers[key].name), element(document, 'p', '', data.officialTiming));
    if (data.timingNote) row.append(element(document, 'p', 'notice', data.timingNote));
    if (data.reviewedAt) row.append(element(document, 'p', 'notice source-reviewed', `공식 자료 검토: ${data.reviewedAt.replaceAll('-', '.')} · ${data.reviewScope}`));
    if (key === 'globalblue') row.append(externalLink(document, '내 거래 진행 상태 확인', 'https://mcc.globalblue.com/searchTransaction', 'source-link'));
    else if (data.source) row.append(externalLink(document, data.source[0], data.source[1], 'source-link'));
    official.append(row);
  }
  const notice = disclosure('PIE VAT 지급 지연 공지 · ' + pieDelayNotice.publishedAt);
  notice.append(element(document, 'p', '', pieDelayNotice.text), element(document, 'p', 'notice', `${pieDelayNotice.verifiedAt.replaceAll('-', '.')} 확인 · ${pieDelayNotice.note}`),
    externalLink(document, '최신 지급 지연 공지 확인', pieDelayNotice.url, 'source-link'));

  section.append(element(document, 'h3', '', '따로 돈 받기를 신청해야 하나요?'),
    element(document, 'p', '', 'OceanRefund와 PIE VAT는 지갑에 환급금이 적립된 뒤 직접 출금 신청을 해야 해요. 승인·적립 표시만으로 송금까지 끝난 것은 아닙니다.'));
  const deadlines = disclosure('업체별 신청 기한·출금 조건 확인');
  for (const [key, data] of Object.entries(refundSummaries)) {
    if (!providers[key]) continue;
    const row = element(document, 'div', 'refund-company');
    row.append(element(document, 'h4', '', providers[key].name));
    for (const [label, value] of [['신청·등록', data.apply], ['출금·수령', data.withdraw]]) {
      const p = element(document, 'p');
      p.append(element(document, 'b', '', label + ' · '), document.createTextNode(value));
      row.append(p);
    }
    if (data.reviewedAt) row.append(element(document, 'p', 'notice source-reviewed', `공식 자료 검토: ${data.reviewedAt.replaceAll('-', '.')} · ${data.reviewScope}`));
    deadlines.append(row);
  }
  deadlines.append(element(document, 'p', 'notice', '구매일부터 90일 이내 출국 시 세관 확인은 별도 절차입니다. 신청·출금 기한이 길어도 세관 확인을 귀국 후로 미룰 수는 없어요.'));
  const back = element(document, 'button', 'smallbtn refund-jump', '아직 등록하지 않았다면 등록 방법 보기');
  back.type = 'button';
  back.addEventListener('click', openRegistration);
  deadlines.append(back);

  section.append(element(document, 'h3', '', '돈은 어떻게 들어오나요?'));
  const methods = element(document, 'div', 'refund-methods');
  for (const [label, text] of [
    ['카드', '신용카드는 이용대금 차감 또는 결제계좌 입금, 체크카드는 보통 연결 계좌에 입금돼요. 카드사마다 표시 방식이 달라요.'],
    ['은행 계좌', '등록한 계좌로 해외 송금돼요. 수취인 이름·계좌 정보가 맞는지, 중개·수취 수수료가 있는지 확인하세요.'],
    ['전자지갑', '지원되는 전자지갑 잔액에 반영돼요. 업체 앱 안의 환급 지갑과 실제 수령용 전자지갑은 구분하세요.'],
  ]) {
    const card = element(document, 'div', 'refund-method');
    card.append(element(document, 'h4', '', label), element(document, 'p', '', text));
    methods.append(card);
  }
  section.append(methods, element(document, 'p', 'notice', '지원 수단은 구매 건마다 다릅니다. 구매 당시와 환급 때의 환율·수수료가 달라 원화 실수령액이 예상액과 다를 수 있어요.'));

  const late = disclosure('아직 돈이 안 들어왔다면?');
  const steps = element(document, 'ol', 'refund-help');
  for (const [title, text] of [
    ['구매 건 상태부터 확인', '세관 확인 완료 여부, 등록 누락·본인인증·수령 정보 보완 요청을 확인하세요. 영수증 QR이나 업체 앱에서 조회할 수 있어요.'],
    ['적립과 송금을 구분', 'OceanRefund·PIE VAT는 출금 신청 상태까지 확인하세요. 매장 준비 단계인지, 송금 완료인지도 확인합니다.'],
    ['송금됐다면 수령처 확인', '카드 명세서·연결 계좌·전자지갑을 확인하세요. JPrefund는 매장 준비에 1개월 이상, 카드 반영에 약 8주가 걸릴 수 있어요.'],
    ['안내 기간을 넘겼다면 문의', '매장 준비 중이면 매장 또는 환급업체, 송금 완료 후 미반영이면 카드사·은행에 문의하세요. 영수증·거래번호·출국일·출금 신청일·현재 상태를 준비하면 도움이 됩니다.'],
  ]) {
    const li = element(document, 'li');
    li.append(element(document, 'b', '', title), element(document, 'p', '', text));
    steps.append(li);
  }
  late.append(steps);
  const unknown = disclosure('어떤 환급업체를 이용했는지 모르겠어요');
  unknown.append(element(document, 'p', '', '영수증·환급 안내서의 업체 로고, QR 주소와 이메일 발신처를 먼저 확인하세요. 한 여행에서도 매장마다 다른 업체를 이용할 수 있어요.'));
  const search = element(document, 'button', 'smallbtn', '구매한 매장 검색으로 확인하기');
  search.type = 'button';
  search.dataset.route = 'stores';
  unknown.append(search, element(document, 'p', 'notice', '매장 검색은 보조 정보예요. 실제 영수증과 구매 건 안내가 우선입니다.'));
  panel.replaceChildren(section);
  const cash = document.getElementById('cash-refund-template').content.cloneNode(true);
  renderCashRefunds(document, cash);
  panel.append(cash);
}
