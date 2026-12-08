// Official service pages and terms checked 2026-12-09. Limits are refund amounts, not purchase prices.
export const cashRefundServices = {
  cashjapan: {
    name: 'Cash Japan',
    providers: 'J-TaxRefund · JPrefund · Global Blue',
    eligibility: 'PIE VAT·OceanRefund는 공식 제휴 목록에 없습니다. 제휴 업체라도 해당 구매 건의 현금 수령 가능 여부를 확인하세요.',
    fee: '환급업체가 지급하도록 지정한 금액의 10%. 매장·환급업체 수수료와 별도이며, 거래별 최소·최대 수수료가 적용될 수 있어요. 최종 지급액은 50엔 단위로 반올림합니다.',
    limit: '무인 키오스크 1회 최대 10만 엔. 유인 창구는 여권 등 추가 확인 후 환급업체에 따라 1인 최대 200만 엔. 업체별 더 낮은 한도가 적용될 수 있어요.',
    note: '유인 창구가 없는 터미널에서는 10만 엔 초과 수령이 불가합니다. 세관 확인 단말기와 현금 환급기는 서로 다른 시설입니다.',
    sources: [['공식 위치·운영시간', 'https://www.cashjapan.com/get-your-refund/'], ['수수료·이용약관', 'https://www.cashjapan.com/ko/terms-and-conditions/']],
    verifiedAt: '2026-12-09',
    airports: [
      { id: 'nrt', name: '나리타 (NRT)', terminals: [
        { name: 'T1', location: '3층 · 남쪽·북쪽 윙', hours: '06:00~23:00', staffed: false },
        { name: 'T2', location: '3층', hours: '06:00~23:00', staffed: false },
        { name: 'T3', location: '3층', hours: '06:00~22:00', staffed: true },
      ] },
      { id: 'kix', name: '간사이 (KIX)', terminals: [
        { name: 'T1', location: '3층', hours: '07:00~24:00', staffed: true },
        { name: 'T2', location: '1층', hours: '24시간', staffed: false },
      ] },
      { id: 'ukb', name: '고베 (UKB)', terminals: [{ name: 'T2', location: '1층', hours: '06:00~24:00', staffed: false }] },
      { id: 'fuk', name: '후쿠오카 (FUK)', terminals: [{ name: '국제선', location: '3층', hours: '07:00~21:00', staffed: true }] },
      { id: 'cts', name: '신치토세 (CTS)', terminals: [{ name: '국제선', location: '3층', hours: '07:00~19:30', staffed: false }] },
      { id: 'ngo', name: '나고야·주부 (NGO)', terminals: [
        { name: 'T1', location: '3층', hours: '07:00~22:15', staffed: true },
        { name: 'T2', location: '2층', hours: '24시간', staffed: false },
      ] },
    ],
  },
  self: {
    name: 'Self Tax Refund',
    providers: 'J-TaxRefund · JPrefund',
    eligibility: '이 가이드의 5개 업체 중 2개 업체가 공식 목록에 있습니다. 그 외 Global Tax Free-Planet·AddSmart·LINKTIVITY·IntaSect도 지원합니다. Global Blue와 Global Tax Free-Planet은 다른 업체입니다.',
    fee: '기본 기준은 세전 구매금액의 1.1%(세금 포함). 또는 환급업체 수수료 공제 후 금액에 지정 요율을 적용할 수 있어요. 지급액의 100엔 미만 끝자리는 버림 처리합니다. 매장이 비용을 부담하는 경우도 있으므로 화면의 실수령액을 확인하세요.',
    limit: '최소 100엔, 서비스 최대 100만 엔. 환급업체가 더 낮은 한도를 정할 수 있으며, 구매 건별 일부 금액만 수령할 수는 없습니다.',
    note: '사전 업체 등록이 필요합니다. 여권 1개 명의씩 처리하며, 세관 결과 반영까지 수분 걸릴 수 있어요. 일본공항빌딩·GLORY의 무인 현금 환급 서비스입니다.',
    sources: [['공식 지원 업체·공항 안내', 'https://www.glory.co.jp/selftaxrefund/en/'], ['수수료·이용약관', 'https://www.glory.co.jp/files/user/selftaxrefund/pdf/STRterms_EN_20261101.pdf']],
    verifiedAt: '2026-12-09',
    airports: [
      { id: 'hnd', name: '하네다 (HND)', terminals: [
        { name: 'T2 국제선', location: '3층 출국장 · 출국심사 후', hours: '06:45~다음 날 01:30', staffed: false },
        { name: 'T3', location: '3층 출국장 · 출국심사 후', hours: '24시간', staffed: false },
      ] },
      { id: 'nrt', name: '나리타 (NRT)', terminals: [
        { name: 'T1', location: '중앙빌딩 4층 · 보안검색 전', hours: '06:00~24:00', staffed: false },
        { name: 'T2', location: '본관 3층 · 보안검색 전', hours: '06:00~24:00', staffed: false },
      ] },
      { id: 'oka', name: '나하 (OKA)', terminals: [{ name: '국제선', location: '2층 출국장 · 출국심사 후', hours: '06:45~21:30', staffed: false }] },
    ],
  },
};
