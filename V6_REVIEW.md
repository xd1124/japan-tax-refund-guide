# V6 검토 기록

## 기준 및 범위

- 기준: GitHub `xd1124/japan-tax-refund-guide` main `2dc66c46c5feef6c2cf05acb4d966959b20d18aa` (2026.12.02 확인).
- 별도 로컬 사본에서 검토 후 2026.12.02 사용자 배포 승인을 받음.
- 기존 80개 매장, 검색, 환율·계산기, 체크리스트 저장, V5 초보자 안내 유지.
- 귀국 전 수령 화면만 통합. 쇼핑 후 업체별 등록 버튼과 선택 상태는 유지.

## 공식 자료 검토 (2026.12.02)

| 항목 | 근거 및 적용 |
| --- | --- |
| J-TaxRefund | [공식 FAQ](https://j-taxrefund.com/faqs)를 실제 브라우저에서 확인. 구매 다음 날부터 180일 내 계정·본인확인·수단 등록, 지급 수 주~2개월. 기존 TaxFreeOnline 한정 문구 교체. |
| JPrefund | [공식 구매자 안내](https://jprefund.com/landing)에서 구매일부터 200일, 매장별 출국 후 1개월 이상, 공항 현금은 출국 전 등록 확인. 귀국 후 신청 및 송금 수단별 1~5영업일/수분~24시간/수일~1개월 이상·카드 약 8주는 사용자가 이번 요청에 명시한 기존 공식 화면 검토 내용 반영. 이번 공개 웹 조회에서 세부 송금 기간까지 독립적으로 재확인하지는 못함. |
| OceanRefund | [공식 출금 기한](https://support.ocean.inc/hc/en-us/articles/5764374455198-Is-there-a-deadline-to-withdraw-my-refund), [상태 설명](https://support.ocean.inc/hc/en-us/articles/5764417216286-What-does-each-refund-status-in-my-Ocean-account-mean): 세관 확인 후 180일. 적립과 송금·실제 반영 분리. |
| PIE VAT | [일본 전용 FAQ](https://help.pievat.com/en/articles/17765389-how-long-does-it-take-to-receive-my-refund)를 실제 브라우저에서 확인: 출금 신청 후 통상 15영업일. [일본 이용자 약관](https://pievat.com/ko/terms-and-conditions)의 18개월 무활동 조건 확인. 구매 당일 수속은 사용자 제공 공식 FAQ 검토 내용 반영. |
| PIE 지연 공지 | [2026.11.17 공지](https://help.pievat.com/en/articles/17700067-important-notice-regarding-withdrawal-delays-updated-on-nov-17-2026)를 실제 한국어 페이지에서도 확인. 11월 15일이 두 구간에 중복되어 원문을 임의로 16일로 수정하지 않고 ‘11월 하반기’로 표시. 확인일과 공지일 분리. |
| Global Blue | 일본 공통 신청/출금 기한·지급 기간 미확인 상태 유지. 일반 카드 3~5일 수치 제거. [거래별 조회](https://mcc.globalblue.com/searchTransaction)로 연결. |
| Cash Japan | [공식 공항 안내](https://www.cashjapan.com/get-your-refund/) 검색 제공 원문에서 6개 공항·10개 터미널·운영시간·유인 여부·10만/200만 엔·제휴 3개 업체가 사용자 캡처 내용과 일치함을 확인. [공식 약관](https://www.cashjapan.com/ko/terms-and-conditions/)에서 지정 환급액의 10%, 거래별 최소·최대 가능, 50엔 단위 반올림 확인. |
| Self Tax Refund | [공식 안내](https://www.glory.co.jp/selftaxrefund/en/) 검색 제공 원문에서 하네다 T2/T3·나리타 T1/T2·나하 위치/시간·제휴 업체·최소 100엔/최대 100만 엔 확인. [영문 약관](https://www.glory.co.jp/files/user/selftaxrefund/pdf/STRterms_EN_20261101.pdf)에서 세전가 1.1% 또는 지정 요율 확인. 일본어 검색 추출에는 11%로 읽히는 텍스트가 있어 숫자를 그대로 전재하지 않음. 실제 단말기의 적용 조건 우선. |

## 후기와 공개 화면

- ‘1주 이내 수령 사례 다수’는 사용자 요청과 이전 대화에서 합의된 후기 요약이며 전체 이용자의 비율·평균·보장 기간으로 해석하지 않도록 표시.
- 기존 후기 기록은 삭제하지 않음. 후기 출처·원문·개별 사례 링크는 수령 UI에 렌더링하지 않음.
- 공식 조건과 후기 요약은 별도 영역. 부가 정보는 기본 접힘.
- 업체를 모를 때 영수증 확인을 먼저 안내하고 기존 매장 검색 보조 연결 1개만 제공.

## 기준 데이터 변경

`tests/fixtures/content.json`에서 승인된 다섯 업체의 지급 기간, J-TaxRefund 검증 상태, PIE 일본 FAQ URL, V6 업데이트 항목만 변경. 매장 fixture, 가이드/체크리스트 내용은 유지. 전체 fixture를 현재 데이터로 자동 덮어쓰지 않음.

## 실행 및 검증

- 미리보기: `PORT=8766`으로 `node scripts/serve.mjs` 실행. 주소: `http://127.0.0.1:8766/japan-tax-refund-guide/#beforehome` → ‘환급금 받기’.
- `npm` 실행 파일이 없어 잠금 파일 해시가 동일한 V5의 설치된 테스트 의존성을 재사용. 패키지·잠금 파일 변경 없음.
- `npm test`에 해당하는 `node --test tests/*.test.mjs`: 37개 통과.
- 정적 버전은 `node scripts/version-assets.mjs`로 갱신. 최종 캐시 검사와 화면 검증 결과는 아래에 기록.

### PC·모바일 실제 화면 검증

- Chrome에서 PC 1440×1000, 모바일 390×844 및 320×740 크기로 실제 렌더링 확인.
- 공식 기간 펼치기, 서비스 전환, 간사이 T2 24시간·무인·10만 엔, Self Tax Refund 나리타 위치, 수수료 펼치기 확인.
- 등록 화면으로 이동 → PIE VAT 선택 → 통합 수령 화면 복귀 → 업체 모름 안내 → 유니클로 검색 → 기존 업체 상세 연결 확인.
- 320px에서 긴 영문 제휴사 이름이 가로 넘침을 일으켜 줄바꿈 보완. 수정 후 내용 너비와 화면 너비가 모두 305px(스크롤바 제외)로 일치.
- 브라우저 오류·경고 로그 없음. 화면 캡처는 로컬 검토 폴더에 보관하며 배포 소스에는 포함하지 않음.
- `node scripts/version-assets.mjs --check` 통과. `git diff --check` 통과.
