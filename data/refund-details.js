export const refundDetails = {
  jtax: { deadline: "구매 다음 날부터 180일 이내 계정 생성·여권 본인확인·환급 수단 등록을 완료하세요.", source: ['J-TaxRefund 공식 FAQ', 'https://j-taxrefund.com/faqs'], reviews: [
    ['2026-11-23 · 한국어 블로그', '나고야 GU 구매 건: 세관 확인 약 1시간 후 처리 중 표시. 24시간 이내에는 아직 미입금.', 'https://goldenori.com/%EC%9D%BC%EB%B3%B8-%EB%A9%B4%EC%84%B8-%ED%99%98%EA%B8%89-%EB%B0%A9%EB%B2%95-%EC%A3%BC%EB%B6%80%EA%B3%B5%ED%95%AD/'],
    ['2026-11-10 · Reddit', '11월 2일 세관 확인 후 10일 Mastercard 체크카드 수령 (8일). JPrefund도 함께 수령했다고 보고.', 'https://www.reddit.com/r/JapanTravelTips/comments/1xlfigz/new_japan_tax_free_procedure_2026/'],
    ['2026-11-16 · Reddit', 'Visa 체크카드 실패 후 신용카드로 변경, 2~3일 후 수령했다는 사례.', 'https://www.reddit.com/r/JapanTravelTips/comments/1xu9g1q/jtaxrefund_processing_failed/'],
    ['2026-11-21 · Reddit', '11월 13일 출국 후 21일 입금 사례. 같은 게시물에 미입금 사례도 있음.', 'https://www.reddit.com/r/JapanTravelTips/comments/1xycrjj/did_anyone_use_jtaxrefund/'] ] },
  globalblue: { deadline: "일본 거래에 공통으로 적용되는 등록·신청 기한은 미확인. 면세 서류의 안내를 확인하세요.", reviews: [['2026-11-26 · Reddit','11월 11일 귀국한 여행자가 J-TaxRefund·JPrefund·Global Blue는 3일 이내 처리되었다고 보고. 실제 입금 시점은 불명확.','https://www.reddit.com/r/JapanTravelTips/comments/1y5x3om/refund_timeline_for_pievat/']] },
  pie: { deadline: "구매 당일 매장 또는 면세 카운터에서 수속을 완료하세요. 개별 제휴 매장에서는 매장을 떠나기 전에 완료해야 합니다.", source: ['일본 공식 신청 기한', 'https://help.pievat.com/en/articles/10599489-is-there-a-time-limit-for-submitting-a-tax-free-application'], reviews: [['2026-11-26 · Reddit','11월 11일 귀국 후 미지급 사례 및 26일 소요 댓글. 다른 댓글은 12월 12일 지급 예정 안내를 받았다고 보고.','https://www.reddit.com/r/JapanTravelTips/comments/1y5x3om/refund_timeline_for_pievat/']] },
  jprefund: { deadline: "구매일부터 200일 이내 환급 신청. 귀국 후에도 신청할 수 있지만 세관 확인은 출국할 때 완료해야 해요.", source: ['JPrefund 공식 구매자 안내', 'https://jprefund.com/landing'], reviews: [['2026-11-10 · Reddit','11월 2일 확인 후 10일 Mastercard 체크카드 수령. 화면에 표시된 금액과 실제 금액이 일치했다고 보고.','https://www.reddit.com/r/JapanTravelTips/comments/1xlfigz/new_japan_tax_free_procedure_2026/']] },
  ocean: { deadline: "공통 등록 마감일은 미확인. 구매 건의 안내에 따라 등록하세요.", source: ['Ocean 상태 안내 (기존 출처)', 'https://support.ocean.inc/hc/en-us/articles/5764417216286-What-does-each-refund-status-in-my-Ocean-account-mean'], reviews: [['2026-11-05 · Reddit','나리타에서 Ocean 구매 건 세관 승인 및 이메일 확인. 실제 입금일은 미보고.','https://www.reddit.com/r/JapanTravelTips/comments/1xoi3hh/new_japan_tax_refund_narita/']] }
};

// Application, withdrawal and payout are separate. Review scope/date is recorded per provider.
export const refundSummaries = {
  "jtax": {
    "reviewedAt": "2026-12-09",
    "reviewScope": "공식 FAQ의 등록 기한·지급 기간 확인. 개별 매장 수수료는 별도 확인이 필요해요.",
    "apply": "구매 다음 날부터 180일 이내 계정 생성·여권 본인확인·환급 수단 등록을 완료하세요.",
    "withdraw": "등록과 세관 확인을 마치면 선택한 수단으로 환급이 진행됩니다. 현금 수령은 출국 전 별도 준비가 필요해요.",
    "officialTiming": "환급 수단에 따라 몇 주~약 2개월.",
    "timingNote": "구매일로부터 무조건 이 기간 안에 입금된다는 뜻은 아닙니다.",
    "source": [
      "공식 FAQ",
      "https://j-taxrefund.com/faqs"
    ]
  },
  "jprefund": {
    "reviewedAt": "2026-12-09",
    "reviewScope": "공식 구매자 안내의 신청 기한·송금 후 기간·공항 현금 조건 확인. 매장별 비용은 별도예요.",
    "apply": "구매일부터 200일 이내 환급 신청. 귀국 후에도 신청할 수 있지만 세관 확인은 출국할 때 완료해야 해요.",
    "withdraw": "등록한 수단으로 송금됩니다. 공항 현금 수령은 출국 전에 본인 정보를 등록하고 Cash at Airport를 선택하세요. JPrefund 공항 현금 수령 한도는 1회 여행 합계 10만 엔이며, 구매 건별 지원·준비 완료 여부를 확인해야 해요.",
    "officialTiming": "송금 후: 계좌 1~5영업일 · 전자지갑 수분~24시간 · 카드 수일~1개월 이상.",
    "timingNote": "송금 전 매장 준비에 1개월 이상 걸릴 수 있으며, 카드 반영까지 약 8주가 걸리는 경우도 있어요. 위 기간은 구매일부터의 총 대기 기간이 아닙니다.",
    "source": [
      "공식 신청 안내",
      "https://jprefund.com/landing"
    ]
  },
  "ocean": {
    "reviewedAt": "2026-12-09",
    "reviewScope": "공식 도움말의 지급 예상 기간·출금 기한·수수료·상태 설명 확인. 여행자 사례의 지급 완료를 확인한 것은 아니에요.",
    "apply": "공통 등록 마감일은 미확인. 구매 건의 안내에 따라 등록하세요.",
    "withdraw": "세관 확인 완료(Approved) 후 180일 이내 지갑에서 출금 신청. 기간이 지나면 해당 환급금이 소멸합니다.",
    "officialTiming": "환급 신청·세관 확인을 마치고 지갑에서 출금 신청한 뒤 약 2~4주.",
    "timingNote": "수령 수단·금융기관 처리·휴일에 따라 달라져요. 신청 화면 안내가 우선이며 Refund sent는 송금 완료를 뜻합니다. 실제 입금 반영과는 다를 수 있어요.",
    "source": [
      "공식 지급 기간",
      "https://support.ocean.inc/hc/en-us/articles/5764433574302-How-long-does-it-take-to-receive-my-refund-after-customs-confirmation"
    ]
  },
  "pie": {
    "reviewedAt": "2026-12-09",
    "reviewScope": "일본 FAQ의 구매 당일 수속·수수료·지급 기간과 지연 공지, 약관의 잔액 조건 확인. 매장별 제휴는 별도예요.",
    "apply": "구매 당일 매장 또는 면세 카운터에서 수속을 완료하세요. 개별 제휴 매장에서는 매장을 떠나기 전에 완료해야 합니다.",
    "withdraw": "앱에 적립된 환급금은 직접 출금 신청하세요. 18개월간 출금·신규 환급금 적립이 모두 없으면 잔액이 소멸할 수 있어요. 구매일·출국일 기준의 고정 출금 마감은 아닙니다.",
    "officialTiming": "앱에서 출금 신청 후 통상 15영업일 이내.",
    "timingNote": "지급 지연 공지가 있는 경우 해당 예상 일정을 별도로 확인하세요.",
    "source": [
      "일본 공식 지급 안내",
      "https://help.pievat.com/en/articles/17765389-how-long-does-it-take-to-receive-my-refund"
    ]
  },
  "globalblue": {
    "reviewedAt": "2026-12-09",
    "reviewScope": "일반 도움말과 Cash Japan 제휴 목록 검토. 일본 공통 신청 기한·지급 기간은 여전히 미확인이에요.",
    "apply": "일본 거래에 공통으로 적용되는 등록·신청 기한은 미확인. 면세 서류의 안내를 확인하세요.",
    "withdraw": "구매 건별 수령 방식·진행 상태를 확인하세요. 구매일부터 90일은 출국 시 세관 확인 기한입니다.",
    "officialTiming": "일본 신제도에 공통 적용되는 공식 지급 기간은 확인되지 않았습니다.",
    "timingNote": "일반 해외 카드 환급 기간을 일본 거래의 지급 기간으로 적용하지 않습니다.",
    "source": [
      "거래별 상태 확인",
      "https://mcc.globalblue.com/searchTransaction"
    ]
  }
};

export const pieDelayNotice = {
  publishedAt: '2026.11.17', verifiedAt: '2026-12-09',
  text: '공식 공지의 출금 신청일 기준 예상 일정: 10월 16~31일 신청분은 11월 중순~말, 11월 1~15일은 12월 초~중순, 11월 15~30일은 12월 중순~말이에요. 이 공지에는 12월 신청분의 예상 일정이 없습니다.',
  note: '예상 일정이며 실제 지급 완료를 뜻하지 않습니다. 원문은 11월 15일이 두 구간에 겹치므로 해당 날짜 신청 건은 업체에 확인하세요. 안내 기간이 지났는데 미입금이면 거래 상태를 확인하고 PIE VAT에 문의하세요.',
  url: 'https://help.pievat.com/en/articles/17700067-important-notice-regarding-withdrawal-delays-updated-on-nov-17-2026',
};
