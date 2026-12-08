# Store Finder 데이터 검토 — 2026.11.24

## 구조와 유지보수

- 기존 22개와 추가 58개 항목의 내용·출처·확인 상태를 `data/stores.js`의 단일 스키마로 보존합니다. 실행 중 구형/신규 배열을 병합하지 않습니다.
- 검색은 `assets/js/search.js`, 표시는 `assets/js/stores.js`, 스타일은 `assets/css/stores.css`입니다. 방문자용 외부 라이브러리는 없습니다.
- `scope`는 branch(개별 지점), facility(쇼핑시설), chain(체인 공통)입니다. `parentFacilityId`는 입점 매장과 시설을 연결합니다.
- `taxFreeAvailability`와 `providerStatus`(기존 refundProviderStatus/level)는 독립 상태입니다. 공식 면세 목록에 있어도 환급업체를 추정하지 않습니다. null은 미확인입니다. `providerId`는 기존 service, `providerLabel`은 기존 provider 표시를 보존합니다.
- `verifiedAt`은 자료 검토일입니다. 현장 확인일, 게시일, 경험일을 의미하지 않습니다. 기존 확인일은 만들지 않았습니다.
- 중요한 기능 변경은 `CHANGELOG.md`와 `data/changelog.js`를 함께 수정합니다. 사소한 데이터 보완은 이 문서에 기록합니다. 아래 조사 기록의 이전 파일명은 조사 당시 기준입니다.

## 추가 범위

36개 항목: 나고야 11, 도쿄 16, 기타 지역(요코하마) 1, 전국 체인 공통 8.
개별 지점 23개 중 공식 면세 안내 확인 22개, 지점 존재만 확인 1개. 시설 5개는 입점 점포별 상태입니다.
새 지점 23개 중 환급업체 공식 확인 6개(Global Blue), 미확인 17개.
기존 항목 22개와 합쳐 총 58개입니다. 체인 공통 항목을 지점 수에 포함하지 않습니다.

## 근거와 한계

각 항목의 정확한 링크는 `stores-data.js`의 `sources`에 저장하고 화면에 표시합니다. 검색 도구에서 공식 페이지 본문 및 공식 도메인의 색인 결과를 함께 검토했습니다. 일부 직접 열기 결과는 수개월 전 캐시였고, 일부는 수집 실패했습니다. 모든 URL에 실시간 HTTP 200 검사를 완료했다는 의미는 아닙니다.

- 로프트: 사카에(525), 미나토(441), 이케부쿠로(193), 신주쿠산초메(659) 공식 지점 페이지에서 접수 시간·면세 표시 확인. 긴자는 공식 전용 페이지. 업체·수수료는 미확인. 시부야는 최신 검색 자료와 이전 본문 주소가 달라 주소를 미기재했습니다.
- 나고야돔마에 로프트: 공식 개점 뉴스(715249 / shop_id=673)만 확인. 면세 가능으로 확정하지 않았습니다.
- 나고야·시부야 PARCO: 공식 `/taxfree/`에서 통합 카운터 없음, 입점 점포별 수속 확인. 나고야 포켓몬센터는 나고야 PARCO 대상 점포 목록 근거이며 다른 포켓몬센터의 업체를 승계하지 않습니다.
- 이케부쿠로 PARCO: 공식 대상 점포 목록 근거. 나고야·시부야의 카운터 규정을 일괄 복사하지 않았습니다.
- 마쓰자카야 나고야: 최신 공식 색인에 세전 구매액 최대 2.3% 명시. 이전 본문에는 1.55%가 있어 사용하지 않았습니다. 일본어 안내의 본관 6층과 다른 언어의 남관 3층 정보가 충돌해 카운터 재확인을 표시합니다.
- JR 나고야 다카시마야: 공식 FAQ의 11층·당일 수속만 반영. 이전 제도의 수수료·한도·포장 규정을 제외했습니다. 신주쿠는 공식 서비스 페이지의 당일 11층 수속과 개정 공지 확인.
- 나고야 사카에 미쓰코시·이세탄 신주쿠: 해당 공식 해외 방문객 안내에서 면세 안내 확인. 업체·수수료·정확한 카운터 층은 추정하지 않았습니다.
- ShinQs: 공식 외국인 안내 및 개정 제도 안내에서 영수증/입점 매장에 따른 B1 또는 개별 수속 구분. GINZA SIX는 공식 서비스 페이지의 카운터 대상 매장 구매분 범위만 반영합니다.
- 빅카메라: 나고야역 서쪽·유라쿠초 공식 지점 페이지와 나고야 관광 공식 JR 게이트타워 안내의 면세 취급 확인. 체인/후기 업체를 새 지점에 자동 지정하지 않았습니다.
- 무인양품 긴자: 공식 지점 페이지의 4층 면세 계산대만 반영. 과거 체인 한도는 제외했습니다.
- 요도바시: [2026.11 시행 공식 공지](https://www.yodobashi.com/ec/support/news/2610280032675/index.html), [Global Blue 공식 발표](https://prtimes.jp/main/html/rd/p/000000027.000022577.html)의 대상 11개 지점 목록에서 이번 6개 지점 확인. 공식 색인에서 제휴업체와 세관 미확인 시 등록 카드 청구 조건 확인. 접수 층·시간·수수료는 미확인입니다.
- 유니클로·GU: 공식 환급 FAQ의 J&J Tax Free / J-TaxRefund, 환급액 기준 약 10%를 체인 공통 정보로만 반영. 개별 지점 면세 취급은 확정하지 않습니다.
- 핸즈: 확인한 나고야 PDF는 개정 전 자료입니다. 체인 항목에 이전 자료임을 표시하고 새 지점의 현행 절차로 사용하지 않습니다.
- 제도 교차 확인: [관광청 여행자 안내](https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00021.html), [국세청 자료 위치](https://www.nta.go.jp/publication/pamph/shohi/menzei/201805/format/002.htm), [빅카메라 개정 안내](https://www.biccamera.com/bc/c/super/okaimono/oshiharai/taxfree/index.jsp), [미쓰코시·이세탄 공지](https://www.isetan.mistore.jp/common/important_news/importantnews_detail024.html). 국세청은 연결 위치 확인이며 원문 전체 재검증은 완료하지 못했습니다.

## 여행자 후기 조사

새로 확정한 후기: 0건. 기존 제보와 기존 업체 가이드는 보존했습니다.

| 후보 | 검토 결과 | 처리 |
|---|---|---|
| [goldenori 나고야·주부공항](https://goldenori.com/일본-면세-환급-방법-주부공항/) | 검색 발췌는 2026.11 개인 경험과 작성 시 환급 미수령을 언급. 본문 열기 실패, 게시일 메타데이터와 본문 작성 시점이 달라 정확한 날짜·지점 검증 불가 | 검토 후보로만 보존. 환급 완료·특정 지점에 연결하지 않음 |
| [Reddit 1xlfigz](https://www.reddit.com/r/JapanTravelTips/comments/1xlfigz/) | 본문 수집 실패 | 제외 |
| [Reddit 1xyiuik](https://www.reddit.com/r/JapanTravelTips/comments/1xyiuik/) | 본문 수집 실패 | 제외 |
| [Reddit 1xz6bhc](https://www.reddit.com/r/JapanTravelTips/comments/1xz6bhc/) | 본문 수집 실패 | 제외 |

한국어·일본어·Reddit 추가 검색에서 검증 가능한 신규 1차 경험을 확보하지 못했습니다. 뉴스·업체 공지·일반 안내를 여행자 후기 수로 계산하지 않습니다. 향후 후기에는 실제 지점, 구매일, 출국일, 공항, 업체, 환급 상태/완료 여부, 게시일, 원문, 미확인 사항을 각각 기록하세요.

## 추가 확인이 필요한 대상

- 돈키호테 도쿄·나고야 지점: 지점별 개정 후 수속·업체 검증 보류. 기존 체인 제보 유지.
- 유니클로·GU 도쿄·나고야 지점: 체인 안내만 확인. 지점별 면세 제외 여부 검증 보류.
- 핸즈 나고야·도쿄, 무인양품 나고야: 최신 개별 안내 확보 필요.
- 미쓰코시 긴자: 개정 공지 연결은 확인했지만 지점 수속 자료를 충분히 검증하지 못해 신규 지점 추가 보류.
- 모든 업체 미확인 지점, 로프트 신규 지점 면세 가능 여부, 마쓰자카야 카운터 언어별 충돌은 현장·최신 공식 안내 재확인 필요.

## 검사

`node tests/store-finder.test.cjs`: 구문, 원본 22개 보존, 한국어/일본어/영어/초성 검색, 지역 필터, 중복 ID, 상위 시설 연결, 미확인 상태, 수수료 기준, 기존 앱·환율 코드 보존을 검사합니다. URL 문법 검사는 링크의 가용성 보장이 아닙니다. 화면·모바일 동작은 별도 브라우저 검사 대상입니다.


## DAISO·Seria 지점 확장 — 2026.11.24

이번 추가 22지점(DAISO 16, Seria 6), 나고야 10(DAISO 6, Seria 4). 기존 58항목을 보존해 총 80항목입니다.
추가분 면세 가능 공식 확인 0, 면세 대상 아님 공식 확인 2, 미확인 20. 환급업체 미확인 20, 해당 없음 2. 체인 전체로 일반화하지 않습니다.

`not-eligible`은 공식 면세 제외, `unknown`은 면세 여부 미확인입니다. 기존 `official`, `tenant`, `branch-check`의 의미는 보존했습니다. `refundProviderStatus: not-applicable`은 공식 제외 지점에만 사용합니다. 층수·주소 미확인은 null입니다. DAISO 계열의 Standard Products·THREEPPY 정보는 복사하지 않았습니다.

### 지점별 출처

| 지점 | 지역 | 층 | 면세 상태 | 공식 자료 |
|---|---|---|---|---|
| 다이소 나고야 사카에 스카일점 | 나고야 | 7F | 미확인 | [공식 지점 안내](https://www.daiso-sangyo.co.jp/shop/detail/007352) |
| 다이소 나고야 이마이케점 | 나고야 | 미확인 | 미확인 | [공식 지점 안내](https://www.daiso-sangyo.co.jp/shop/detail/007231) |
| 다이소 나고야 호리타점 | 나고야 | 미확인 | 미확인 | [공식 지점 안내](https://www.daiso-sangyo.co.jp/shop/detail/005589) |
| 다이소 나고야 나루파크점 | 나고야 | 2F | 미확인 | [공식 지점 안내](https://www.daiso-sangyo.co.jp/shop/detail/003097) |
| 다이소 샴피아포트 나고야 다카쓰지점 | 나고야 | 미확인 | 미확인 | [공식 지점 안내](https://www.daiso-sangyo.co.jp/shop/detail/007339) |
| 다이소 나고야 오스점 | 나고야 | 1F | 미확인 | [공식 지점 안내](https://www.daiso-sangyo.co.jp/shop/detail/009076) |
| 다이소 시부야 마크시티점 | 도쿄 | 1F | 미확인 | [공식 지점 안내](https://www.daiso-sangyo.co.jp/shop/detail/003086) · [브랜드 안내](https://www.s-markcity.co.jp/shop-restaurant/w-1-4-1/) |
| 다이소 시부야 센터가이점 | 도쿄 | 미확인 | 미확인 | [공식 지점 안내](https://www.daiso-sangyo.co.jp/shop/detail/008931) |
| 다이소 하라주쿠점 | 도쿄 | 2F | 미확인 | [공식 지점 안내](https://www.daiso-sangyo.co.jp/shop/detail/007157) |
| 다이소 난바 워크점 | 오사카 | 미확인 | 미확인 | [공식 지점 안내](https://www.daiso-sangyo.co.jp/shop/detail/002627) · [브랜드 안내](https://walk.osaka-chikagai.jp/index.php/shopguide/586) |
| 다이소 신사이바시점 | 오사카 | 3F | 미확인 | [공식 지점 안내](https://www.daiso-sangyo.co.jp/shop/detail/008646) |
| 다이소 구로몬시장점 | 오사카 | 1F | 미확인 | [공식 지점 안내](https://www.daiso-sangyo.co.jp/shop/detail/005312) |
| 다이소 이온몰 교토점 | 기타 지역 | 4F | 미확인 | [공식 지점 안내](https://www.daiso-sangyo.co.jp/shop/detail/008286) |
| 다이소 하카타 버스터미널점 | 기타 지역 | 5F | 미확인 | [공식 지점 안내](https://www.daiso-sangyo.co.jp/shop/detail/001516) · [브랜드 안내](https://www.h-bt.jp/floor/shop31.html) |
| 다이소 삿포로 다누키코지 2초메점 | 기타 지역 | 6F | 미확인 | [공식 지점 안내](https://www.daiso-sangyo.co.jp/shop/detail/002210) |
| 세리아 시미즈야 후지가오카점 | 나고야 | 4F | 미확인 | [공식 지점 안내](https://www.shimizuya.co.jp/store/p871/) · [브랜드 안내](https://shop.seria-group.com/seria/info/000002229) |
| 세리아 오스점 | 나고야 | 미확인 | 미확인 | [공식 지점 안내](https://www.kinsyachi.com/shop/seriaosuten/) |
| 세리아 아스날 가나야마점 | 나고야 | 3F | 미확인 | [공식 지점 안내](https://www.asunal.jp/shopguide/detail/?cd=000050) · [브랜드 안내](https://www.asunal.jp/news/) |
| 세리아 빅카메라 나고야역 서쪽점 | 나고야 | 5F | 미확인 | [공식 지점 안내](https://www.biccamera.com/bc/i/shop/shoplist/shop033.jsp) |
| 세리아 키테라타운 후쿠오카 나가하마점 | 기타 지역 | 3F | 미확인 | [공식 지점 안내](https://fukuoka-nagahama.kiteratown.jp/tenpo/seria/) · [브랜드 안내](https://shop.seria-group.com/seria/info/000002463) |
| 다이소 마로니에 게이트 긴자점 | 도쿄 | 마로니에 게이트 긴자 2 · 6F | 대상 아님 · 공식 확인 | [공식 지점 안내](https://www.marronniergate.com/shop/index/304) |
| 세리아 이케부쿠로 P’PARCO점 | 도쿄 | P’PARCO 5F | 대상 아님 · 공식 확인 | [공식 지점 안내](https://ikebukuro.parco.jp/shop/detail/?cd=027190) |

긴자 DAISO와 이케부쿠로 Seria는 각각 시설 공식 페이지의 ‘免税 対象外’를 확인했습니다. 다른 20곳은 공식 지점·시설·상점가 안내로 존재를 확인했으나 면세 여부와 환급업체를 확정할 자료는 찾지 못했습니다. 빅카메라의 면세 표시는 입점 Seria에 적용하지 않습니다. 검색 색인 및 열람 가능한 공식 본문을 검토했으며 캐시된 자료도 포함되어 현장 영업·접수 상황을 보장하지 않습니다.

### 2026.11.1 이후 여행자 후기 조사

검증 가능한 DAISO·Seria 구매·환급 경험 0건, 환급 완료 사례 0건. 브랜드·지점·구매일·공항·업체·완료 증빙·작성일·원문 URL을 갖춘 후기를 확인하지 못해 데이터 배열은 비워 두었습니다. ‘없음’이 아닌 이번 검색 범위 내 미검증입니다.

- 한국: 네이버 블로그/카페 대상 검색 및 일반 검색. 해당 도메인은 robots 제한으로 원문 검증 불가.
- 일본: X, note, Yahoo!知恵袋 대상 DAISO·Seria/免税/リファンド/2026.11 검색. 조건에 맞는 지점별 실제 환급 후기를 검증하지 못함.
- 해외: Reddit JapanTravelTips 및 일반 검색. [Seria 방문 글](https://www.reddit.com/r/TabiJapan/comments/1w84nei/this_sub_told_me_to_check_out_seria_i_finally_did/)은 제도 시행 전 글이므로 제외.
- [100엔숍 비교 안내](https://imaginarithink.com/entry/일본-100엔숍-비교-다이소-세리아-캔두-3코인즈)는 정보 안내 글로 실제 환급 후기에 포함하지 않음.
- 제도 확인: [관광청 공식 안내](https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00019.html). 이전 제도의 구매한도·수수료를 신규 지점 데이터에 전용하지 않음.

### 환급 상세 안내 로컬 검토본
- 신청·등록 기한과 출금 기한은 별도 표시. TaxFreeOnline 및 판매점용 JPrefund 약관은 해당 범위로 한정하고, OceanRefund 180일은 기존 공식 안내 기록으로 표시. PIE VAT 지급 목표와 여행자 수령 사례는 구분. 이번 UI 수정에서는 출처 원문을 새로 검증하지 않았으며 미확인 마감일은 앱 또는 구매 건별 안내를 우선한다.


## V5 초보자 안내 (승인된 미리보기 기준)
- V5에 포함된 공식 규정·비교표를 적용했습니다. 이번 통합에서 원문 재검증을 별도로 완료한 것으로 기록하지 않습니다. 업체별 미확인 정보·여행자 후기와 별개입니다.
- 일본 세관: https://www.customs.go.jp/kaigairyoko/taxrefund.htm
- 관광청 한국어 안내: https://www.mlit.go.jp/kankocho/tax-free/content/001991776.pdf
- 국세청 개정 안내: https://www.nta.go.jp/publication/pamph/shohi/menzei/202506/pdf/0025006-106.pdf
# V6 추가 검토 · 2026.12.02

환급 등록·출금 기한, 지급 기간, Cash Japan 및 Self Tax Refund의 공식 출처와 재검증 범위는 [V6_REVIEW.md](V6_REVIEW.md)의 ‘공식 자료 검토’에 기록했습니다. JPrefund의 세부 송금 기간은 사용자 제공 공식 화면 검토 내용에 근거하며, 이번 공개 웹 재확인과 구분합니다. 후기 출처는 검토용으로 보존하되 수령 화면에는 노출하지 않습니다.


## V7 면세 기준·구매기록 상태 재검증 (2026-12-02~03)
- 관광청 여행자 안내: https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00021.html — 같은 매장의 하루 세전 합계 5,000엔 이상, GREEN/RED 검사 구분. 5,500엔·5,400엔은 각각 10%·8%만 적용한 산술 예시이며 혼합 세율에는 세전 합계를 사용.
- 관광청 사업자 FAQ 13: https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00024.html — 공동 면세 카운터 위탁 매장의 하한액 합산 특례 유지. 다른 날짜 합산으로 확장하지 않음.
- 국세청 온라인 수속 FAQ Q5-1, Q6-1~4: https://www.nta.go.jp/publication/pamph/shohi/menzei/201805/format/002/onlinetetsuzuki/faqkor.htm — 구매기록의 기호와 수속 결과를 분리. Not Completed는 반출 확인이 필요하며 미완료로는 환급 불가. 실제 결과 화면에서 검사 필요 안내를 받으면 세관 확인을 받아야 함.
- 기존 airport-1.jpg 한 장 재사용. 이미지의 빨간 표시가 있는 구매 금액 오른쪽 기호를 안내하며 가상 RED 이미지는 생성하지 않음.
- V6 업체별 신청 기한·현금 수령·후기 자료와 매장 데이터는 이번 규정 검증 대상으로 변경하지 않음. OceanRefund 사례의 결제 총액은 자료에 없어 역산·추정하지 않음.

## V7 추가: 면세제도 변경 배경 (확인일 2026-12-03)

아래는 정부 공식 자료다. 여행자 후기·추정과 구분하며, 초보자 비교표 내부의 짧은 설명에 사용한다. 부정 이용 대응은 주요 배경 중 하나이며 유일한 목적이라고 단정하지 않는다. 기존 업체별 조건이나 미검증 후기의 근거로 전용하지 않는다.

| 출처명·URL | 접근 및 확인된 사실 | 근거 범위·주의 |
| --- | --- | --- |
| 일본 재무성, 2025년도 세제 개정 설명 ‘소비과세’ — https://www.mof.go.jp/tax_policy/publication/brochure/zeisei2025/03.html | 본문 접근 확인. 국내 부정 유통 대응을 위한 과세 판매 후 환급 방식 전환, 2026-11-01 적용, 세관 반출 확인과 여행자 편의·매장 사무 부담 경감을 설명한다. | 핵심 원문: `免税購入品の国内での横流し等の不正に対応するため`. 의미: 면세 구매품의 일본 국내 불법 유통 등 부정 이용에 대응하기 위해. |
| 관광청 게시 관계부처 자료 ‘外国人旅行者向け免税制度の見直し（案）について’, 2025년 1월 — https://www.mlit.go.jp/kankocho/content/001858413.pdf | 22쪽 PDF 접근 확인. PDF 5쪽은 고액 구매자의 반출 미확인·체납 및 검사 회피 문제, 6쪽은 면세점 부담과 여행자 불편, 8쪽은 부정 유통 대응·과세 판매·출국 반출 확인 후 환급 및 편의·부담 개선을 설명한다. | 당시 세제 개정 대강에 따른 **안**이며 변경 가능성 주의가 있다. 현행 시행 내용의 단독 근거로 사용하지 않고 아래 국세청 확정 안내와 교차 확인했다. |
| 일본 국세청, 환급 방식 개정 안내 — https://www.nta.go.jp/publication/pamph/shohi/menzei/201805/format/002.htm | 페이지 접근 및 2026-11-01 시행 표기 확인. 연결된 2025년 4월 공식 리플릿도 확인했다. | 리플릿: https://www.nta.go.jp/publication/pamph/shohi/menzei/201805/pdf/0025003-110_01.pdf . PDF 1~2쪽에 세금 포함 판매, 출국 시 세관 반출 확인 후 환급, 일반물품·소모품 구분 및 소모품 50만 엔 상한·특수 포장 폐지가 명시되어 있다. |
| 일본 국회, 제217회 참의원 재정금융위원회 제2호(2025-03-13) — https://kokkai.ndl.go.jp/simple/detail?minId=121714370X00220250313 | 회의록 페이지 접근과 회의명·일자 확인. 검색에 잡힌 본문에는 면세제도 악용 사례의 조사·부적정 면세 판매 시정 설명이 있다. | 개별 발언 텍스트 URL은 확인 도구에서 접근 오류가 났다. 이번 검토에서 ‘재판매 방지를 위한 개정’이라는 특정 발언의 문맥·발언번호까지 확정하지 못했으므로 사용자 설명의 직접 근거로 채택하지 않는다. 해당 설명은 위 재무성·관광청 자료로 입증한다. |

화면 출처는 ‘일본 재무성·국세청·관광청 공식 안내 기준’으로 간결하게 표시한다. QR 방식 세 사례는 기존 매장 안내 사례를 보존한 것이며, 위 세제 자료가 모든 매장의 QR 발급을 보장한다고 해석하지 않는다. Visit Japan Web 면세 구매용 QR과 환급 신청용 QR의 용도 구분을 유지한다.

## 제도·환급 안내 공식 재검증 — 2026-12-09

사용자가 제도 변경 안내와 PIE VAT 등 환급업체 정보를 실제로 재확인한 뒤 확인일을 갱신하도록 요청했다. **Asia/Seoul 기준 2026-12-09**에 공식 HTTPS 자료를 열어 검토했다. 기존 메인 개선 때의 정보 변경 금지와 별개로, 이번 요청에 따른 공식 정보 보완이다. 코드 수정일·배포일을 확인일로 사용하지 않았다.

총 37개 공식 URL의 HTTP 200 응답을 확보했다. 응답 성공과 본문 검증은 구분한다. HTML 본문, PDF 원문, 공식 앱이 불러오는 공개 번들을 검토했으며 검색 발췌나 과거 기록만으로 새 확인일을 부여하지 않았다. 요청 URL·최종 URL·응답 해시·검토 제한은 Git 내부의 `docs/data-reviews/2026-12-09/requests.json`에 보존한다. 외부 원문 전체와 개인정보·로그인 자료는 저장소에 넣지 않는다.

### 제도 및 정부 안내

| 공식 자료 | 이번에 확인한 범위 |
| --- | --- |
| [국세청 리펀드 방식 안내](https://www.nta.go.jp/publication/pamph/shohi/menzei/201805/format/002.htm), [공식 리플릿](https://www.nta.go.jp/publication/pamph/shohi/menzei/201805/pdf/0025003-110_01.pdf) | 2026-11-01 전환, 세금 포함 결제 후 반출 확인·환급, 구매 다음 날부터 계산한 90일, 같은 구매기록 물품의 전부 소지, 소모품 상한·특수 포장 폐지. |
| [관광청 여행자 안내](https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00021.html), [사업자 FAQ](https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00024.html), [세관 안내](https://www.customs.go.jp/kaigairyoko/taxrefund.htm) | 같은 날·같은 매장 세전 5,000엔, 공동 면세 카운터 하한 합산 특례, 짐을 부치기 전 확인, GREEN/RED, 소모품 소비 금지, 최종 출국 공항에서 수속. |
| [관광청 한국어 PDF](https://www.mlit.go.jp/kankocho/tax-free/content/001991776.pdf) | 이미지형 PDF 2쪽을 렌더링해 실제 확인. 기존 비교표·환급 흐름·90일·물품 소지·소모품 주의·7개 공항의 VJW 전용 무선LAN 조건과 일치. |
| [국세청 온라인 수속 한국어 FAQ](https://www.nta.go.jp/publication/pamph/shohi/menzei/201805/format/002/onlinetetsuzuki/faqkor.htm) | 구매기록 기호와 수속 결과의 구분, Completed/Not Completed/Not approved or expired, 미완료 시 환급 불가. |
| [재무성 개정 설명](https://www.mof.go.jp/tax_policy/publication/brochure/zeisei2025/03.html) | 국내 부정 유통 대응, 여행자 편의·매장 부담 경감이라는 개정 배경. |
| [디지털청 VJW 한국어 사용법](https://services.digital.go.jp/ko/visit-japan-web/guide/) | 면세 쇼핑 QR의 여권·상륙허가 도장 등록, 지원 매장 사용, 스크린샷 불가, 출국 온라인 세관 확인과의 구분. 미승인 여행 전 시안은 적용하지 않음. |

메인과 초보자 가이드의 **제도 안내 확인일만 2026.12.09로 갱신**한다. 기존 지점별 매장 정보의 확인일을 전체 최신 날짜로 바꾸지 않는다. 공식 자료의 시행일·발행일도 유지한다.

### 환급업체별 확인 및 실제 변경

| 업체 | 공식 출처와 재확인 결과 | 반영·제한 |
| --- | --- | --- |
| J-TaxRefund | [공식 FAQ](https://j-taxrefund.com/faqs)의 연결 앱 번들 `index-6KqkZexb.js` 한국어 FAQ에서 구매 다음 날부터 180일 이내 계정·여권 본인확인·환급 수단 등록, 수단별 몇 주~2개월 확인. [등록 절차](https://j-taxfree.jp/tax-free/refund/?OpBrower=1)도 대조. [유니클로](https://www.uniqlo.com/jp/ja/special-feature/tax-free)에서 J&J/J-TaxRefund와 환급액의 약10% 공제 확인. | 기존 기한·지급 기간 유지, 검토일·범위 표시. 다른 지점·브랜드의 수수료와 제휴까지 재확인한 것으로 표시하지 않음. |
| JPrefund | [구매자 공식 앱](https://jprefund.com/landing)의 연결 번들 `index-C3dhItTl.js` 한국어 FAQ/안내에서 200일·귀국 후 신청, 매장 준비 1개월 이상 가능, 송금 후 계좌1~5영업일·지갑수분~24시간·카드수일~1개월 이상 및 약8주 가능 확인. 공항 현금은 1회 여행 합계10만 엔, 지원 구매 건·준비 완료 필요. | 이전 사용자 화면 근거를 이번 공개 공식 번들 검토로 보강. 신청 기한 링크를 판매점 약관에서 구매자 공식 앱으로 수정. 공항 현금 한도 명시. 거래별 인증·실제 송금 성공을 검사한 것은 아님. |
| OceanRefund | [지급 기간](https://support.ocean.inc/hc/en-us/articles/5764433574302-How-long-does-it-take-to-receive-my-refund-after-customs-confirmation), [180일 출금 기한](https://support.ocean.inc/hc/en-us/articles/5764374455198-Is-there-a-deadline-to-withdraw-my-refund), [상태](https://support.ocean.inc/hc/en-us/articles/5764417216286-What-does-each-refund-status-in-my-Ocean-account-mean), [수수료](https://support.ocean.inc/hc/en-us/articles/5764425049502-Are-there-any-fees-for-refunds), [등록 안내](https://support.ocean.inc/hc/en-us/articles/5764409055006-When-should-I-register-my-refund-method-Can-I-add-or-change-it-after-leaving-Japan) 본문 확인. | **지급 기간 미확인 → 신청·세관 확인 및 지갑 출금 신청 후 약2~4주**로 수정. 처리 수수료 세전 약1~3%, 해당 구매 건 수수료 면제 표시·수령 수단별 별도 출금비용 안내 추가. 신청 화면 우선·180일·상태 구분 유지. 과거 실제 금액 사례는 그대로 보존. |
| PIE VAT | 아래 일본 전용 FAQ·공지·약관을 각각 확인. | **출금 수수료 상한0.32% → 0.36%** 수정. 구매 당일 및 개별 매장 퇴점 전 수속을 명확히 함. 지연 공지 게시일과 이번 확인일 구분. |
| Global Blue | [공식 일반 도움말](https://mcc.globalblue.com/helpCenter)과 Cash Japan 공식 제휴 목록 확인. 기존 일본 제도 발표 URL은 HTTP200이지만 앱 셸만 확보해 본문 재검증 미완료. | 일반 카드2~5일/3~5일·우편21일 등을 일본 신제도에 전용하지 않음. **일본 공통 신청 기한·지급 기간 미확인 유지**. 2026.12.09는 일반 자료의 검토일로만 표시. |

동적 앱은 HTML 셸의 HTTP200만으로 검증 완료 처리하지 않았다. 공식 페이지가 직접 참조하는 동일 공식 도메인의 공개 배포 파일을 HTTPS로 받아 한국어 FAQ와 화면 문구를 확인했다. 로그인·여권 입력·환급 신청 등 실제 거래는 실행하지 않았다.

### PIE VAT 누락 방지 확인

- [일본 수수료 FAQ](https://help.pievat.com/en/articles/17765315-what-fees-apply-when-using-pie-vat-in-japan): 서비스 수수료는 **세전 구매금액1.5~3.0%**, 출금 수수료는 **세전 구매금액0.28~0.36%**. 11,000엔(세전10,000엔) 예시는 환급822~664엔이다. 원문 계산 기준과 상한 변경을 업체 상세·보존 fixture에 함께 반영한다. 계산기의 사용자 입력 공식은 변경하지 않는다.
- [신청 기한 FAQ](https://help.pievat.com/en/articles/10599489-is-there-a-time-limit-for-submitting-a-tax-free-application): 구매 당일 수속, 개별 제휴 매장은 퇴점 전, 면세 카운터는 당일 방문. 출국 시 세관 확인도 별도로 필요하다.
- [지급 기간 FAQ](https://help.pievat.com/en/articles/17765389-how-long-does-it-take-to-receive-my-refund): 출금 신청 후 **통상15영업일**. 현재 지연을 함께 안내한다. [일반 등록 순서](https://pievat.com/ko/tourists/japan/process-for-shopping)의 1개월 문구를 지급 보장이나 추가 기간으로 사용하지 않는다.
- [공지 목록](https://help.pievat.com/en/collections/19788665-announcements-from-pie-vat)은 이번 열람 시 1개 공지를 표시하며 [2026.11.17 지연 공지](https://help.pievat.com/en/articles/17700067-important-notice-regarding-withdrawal-delays-updated-on-nov-17-2026)로 연결된다. 출금 신청일 기준 10/16~31 →11월 중순~말, 11/1~15 →12월 초~중순, 11/15~30 →12월 중순~말. 원문의 11/15 중복을 임의로16일로 수정하지 않는다. **12월 신청분 예상 일정은 해당 공지에 없다.** 예상일 경과를 실제 지급 완료로 표현하지 않는다.
- [일본 이용자 약관](https://pievat.com/ko/terms-and-conditions)의 ‘還付金残高’: 18개월 동안 출금·환급금 적립이 모두 없으면 잔액 소멸 가능. 구매일·출국일 기준 고정 마감으로 해석하지 않는다. 2024년 약관의 일반 처리비3~5%를 일본 전용 FAQ의 세전0.28~0.36%와 합산하거나 같은 기준의 수치로 비교하지 않는다.
- 공지 게시일은 **2026.11.17 유지**, 본문 확인일은 **2026.12.09**. 과거 여행자 후기의 작성일·경험·완료 여부는 갱신하지 않는다.

### 공항 현금 수령

- [Cash Japan 위치·운영시간](https://www.cashjapan.com/get-your-refund/), [한국어 약관](https://www.cashjapan.com/ko/terms-and-conditions/): 기존6공항10터미널의 층·시간·유인 여부, 제휴3업체, 지정 환급액10% 및 50엔 단위 반올림 확인. 무인10만 엔·유인최대200만 엔은 **업체별 조건이 다름**을 명시하고 JPrefund의 더 낮은 한도와 혼동하지 않도록 수정.
- [Self Tax Refund](https://www.glory.co.jp/selftaxrefund/en/), [일본어 약관](https://www.glory.co.jp/files/user/selftaxrefund/pdf/STRterms_JP_20261101.pdf), [영문 약관](https://www.glory.co.jp/files/user/selftaxrefund/pdf/STRterms_EN_20261101.pdf): 기존3공항5터미널의 위치·시간,6개 지원 업체, 최소100엔·최대100만 엔,100엔 미만 버림 확인. 일본어 원문 제7조의 **세전 구매가격1.1% 또는 지정 방식**을 영문과 교차 확인. 이전 일본어 검색 추출의11%를 사용하지 않음.
- 두 서비스의 데이터 `verifiedAt`을2026-12-09로 갱신하고 화면의 하드코딩 날짜를 제거했다. 공항 운영시간은 현장 확인이 아니며 변경될 수 있다.

### 유지한 범위와 미확인 사항

- 80개 매장 데이터·지점별 확인일·환급업체 연결·여행자 후기·브라우저 저장 키·계산식·기존 라우팅은 그대로 유지한다. 지점 전체 재검증·현장 확인을 완료했다고 표시하지 않는다.
- Global Blue 일본 공통 지급 기간, 개별 구매 건의 수수료·승인·입금, 실제 여행자 테스트는 미확인이다.
- 이번 갱신은 개발 브랜치와 별도 V8 미리보기에서 검토한다. main 병합·기존 운영 배포를 실행한 것으로 기록하지 않는다.

### 이번 변경 검증

전체 자동 테스트57개(실패·건너뜀0), JS/MJS38개 문법 검사, 캐시 검사(`46645d94895d`), `git diff --check` 통과. Chromium320·360·390·430·1440px에서 메인/초보자 확인일, 업체 상세 수수료·기간, PIE 공지 게시일/확인일, 현금 서비스별 확인일을 확인했고 가로 넘침·JavaScript 오류는 없었다. 화면 검사의 환율 응답은 격리용 모의값이며 실제 환율 재검증 결과로 취급하지 않는다. 5개 업체 후기 배열·매장80개·기존 가이드/체크리스트·이미지·스타일·저장 모듈과 계산 로직의 보존을 추가 비교했다. 실제 여행자 과업 테스트는 미실시다.
