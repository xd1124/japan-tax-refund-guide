export const refundDetails = {
  jtax: { deadline: 'TaxFreeOnline 구매 건은 구매일(상품 수령일)부터 180일 이내 환급 절차 완료. 다른 매장은 개별 조건 확인.', source: ['TaxFreeOnline 공식 FAQ', 'https://www.taxfreeonline.jp/ja/pages/faq'], reviews: [
    ['2026-11-23 · 한국어 블로그', '나고야 GU 구매 건: 세관 확인 약 1시간 후 처리 중 표시. 24시간 이내에는 아직 미입금.', 'https://goldenori.com/%EC%9D%BC%EB%B3%B8-%EB%A9%B4%EC%84%B8-%ED%99%98%EA%B8%89-%EB%B0%A9%EB%B2%95-%EC%A3%BC%EB%B6%80%EA%B3%B5%ED%95%AD/'],
    ['2026-11-10 · Reddit', '11월 2일 세관 확인 후 10일 Mastercard 체크카드 수령 (8일). JPrefund도 함께 수령했다고 보고.', 'https://www.reddit.com/r/JapanTravelTips/comments/1xlfigz/new_japan_tax_free_procedure_2026/'],
    ['2026-11-16 · Reddit', 'Visa 체크카드 실패 후 신용카드로 변경, 2~3일 후 수령했다는 사례.', 'https://www.reddit.com/r/JapanTravelTips/comments/1xu9g1q/jtaxrefund_processing_failed/'],
    ['2026-11-21 · Reddit', '11월 13일 출국 후 21일 입금 사례. 같은 게시물에 미입금 사례도 있음.', 'https://www.reddit.com/r/JapanTravelTips/comments/1xycrjj/did_anyone_use_jtaxrefund/'] ] },
  globalblue: { deadline: '일본 구매 건의 일괄 신청·출금 기한은 재확인되지 않음.', reviews: [['2026-11-26 · Reddit','11월 11일 귀국한 여행자가 J-TaxRefund·JPrefund·Global Blue는 3일 이내 처리되었다고 보고. 실제 입금 시점은 불명확.','https://www.reddit.com/r/JapanTravelTips/comments/1y5x3om/refund_timeline_for_pievat/']] },
  pie: { deadline: '출금 신청 후 약 1개월 지급 목표와 신청 자체의 마감일은 별개. 마감일 재확인 필요.', reviews: [['2026-11-26 · Reddit','11월 11일 귀국 후 미지급 사례 및 26일 소요 댓글. 다른 댓글은 12월 12일 지급 예정 안내를 받았다고 보고.','https://www.reddit.com/r/JapanTravelTips/comments/1y5x3om/refund_timeline_for_pievat/']] },
  jprefund: { deadline: '판매점용 공식 약관 제5조: 구매일부터 200일 이내 등록 및 신청 완료 필요. 구매자용 화면 조건도 확인.', source: ['SmartDetax 판매점용 약관', 'https://smartdetax.com/terms/jprefund/'], reviews: [['2026-11-10 · Reddit','11월 2일 확인 후 10일 Mastercard 체크카드 수령. 화면에 표시된 금액과 실제 금액이 일치했다고 보고.','https://www.reddit.com/r/JapanTravelTips/comments/1xlfigz/new_japan_tax_free_procedure_2026/']] },
  ocean: { deadline: '기존 공식 안내 기록: 승인 후 180일 이내 지갑에서 출금 신청. 이번 검토에서 원문 재확인은 완료되지 않음.', source: ['Ocean 상태 안내 (기존 출처)', 'https://support.ocean.inc/hc/en-us/articles/5764417216286-What-does-each-refund-status-in-my-Ocean-account-mean'], reviews: [['2026-11-05 · Reddit','나리타에서 Ocean 구매 건 세관 승인 및 이메일 확인. 실제 입금일은 미보고.','https://www.reddit.com/r/JapanTravelTips/comments/1xoi3hh/new_japan_tax_refund_narita/']] }
};

// Deadlines and payout timing have different meanings. Scope is explicit.
export const refundSummaries = {
  jtax: { apply: '구매일(상품 수령일)부터 180일 이내 환급 절차 완료 (TaxFreeOnline 구매 건)', withdraw: '등록한 수단으로 환급 진행', timing: '2~8일 수령 사례 · 지연 사례도 있음', officialTiming: '환급 수단에 따라 다름; 공통 기간 미확인' },
  globalblue: { apply: '일본 구매 건별 안내 확인', withdraw: '수령 방식별 안내 확인', timing: '3일 이내 처리 사례 (입금일 미확인)', officialTiming: '일반 카드 안내 3~5일; 일본 공통 보장 기간 미확인' },
  pie: { apply: '구매 당일 수속 권장; 공식 마감일 미확인', withdraw: '앱에서 출금 가능 여부·기한 확인', timing: '26일 소요 사례 · 지급 지연 사례도 있음', officialTiming: '출금 신청 후 약 1개월 내 지급 목표' },
  jprefund: { apply: '구매 후 200일 이내 등록·신청 (판매점용 약관 기준)', withdraw: '별도 출금 기한 미확인', timing: '8일 만에 체크카드 수령 사례', officialTiming: '송금 수단에 따라 다름; 공통 기간 미확인' },
  ocean: { apply: '별도 등록 마감일 미확인', withdraw: '세관 승인 후 180일 이내 출금 신청 (기존 공식 안내 기록)', timing: '실제 입금 기간 미확인', officialTiming: '출금 수단에 따라 다름; 고정 기간 미확인' }
};
