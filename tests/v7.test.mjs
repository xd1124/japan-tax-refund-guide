import test from "node:test";
import assert from "node:assert/strict";
import { boot } from "./helpers.mjs";

test("여행 카드 3개와 제목 옆 매장 검색 연결, 기존 미리보기 보존", () => {
  const { document: d, click } = boot({ hash: "#home" });
  const cards = [...d.querySelectorAll(".travel-flow > .card")];
  assert.deepEqual(cards.map(el => el.dataset.route), ["before", "afterbuy", "beforehome"]);
  assert.equal(d.querySelectorAll("#home .store-item").length, 4);
  click('.dashboard-section-heading [data-route="stores"]');
  assert.equal(d.querySelector(".page.on").id, "stores");
  assert.match(d.getElementById("store-count").textContent, /80개/);
});

test("면세 기준을 먼저 제공하고 합산·예외·등록 바로가기 보존", () => {
  const { document: d, click } = boot({ hash: "#afterbuy" });
  const before = d.getElementById("shopping-before");
  assert(before.firstElementChild.classList.contains("purchase-minimum"));
  for (const text of ["5,000엔", "5,500엔", "5,400엔", "3,000엔", "2,000엔", "공동 면세 카운터", "같은 구매자", "환급이 완료될 때까지"]) assert(before.textContent.includes(text), text);
  click('[data-registration="ocean"]');
  click("#shopping-registration-open");
  assert.equal(before.hidden, true);
  assert.equal(d.getElementById("shopping-after").hidden, false);
  assert(d.querySelector('[data-registration="ocean"]').classList.contains("active"));
  assert.match(d.getElementById("faq").textContent, /세전 합계 5,000엔 이상/);
  assert.match(d.getElementById("beginner-dialog").textContent, /세전 합계 5,000엔 이상/);
});

test("QR 안내는 한 카드에 통합하고 사례와 등록 연결을 보존", () => {
  const { document: d, click } = boot({ hash: "#afterbuy" });
  const card = d.querySelector("#shopping-before .refund-qr-card");
  assert.equal(d.querySelectorAll(".refund-qr-card").length, 1);
  assert.equal(card.querySelector("h3").textContent, "계산하고 나면 무엇을 받나요?");
  assert(card.previousElementSibling.textContent.includes("여권 또는 QR코드 준비"));
  assert(!card.previousElementSibling.textContent.includes("영수증과 환급용"));
  assert(card.querySelector(".important-emphasis.text-warning").textContent.includes("환급이 완료될 때까지"));
  const details = card.querySelector("details");
  assert(!details.hasAttribute("open"));
  assert.equal(details.querySelectorAll(".step").length, 3);
  for (const text of ["영수증에 QR코드", "환급 안내 책자", "매장 태블릿", "서로 다른 용도"]) assert(details.textContent.includes(text));
  assert.equal(card.lastElementChild.id, "shopping-registration-open");
  click("#shopping-registration-open");
  assert.equal(d.getElementById("shopping-after").hidden, false);
});

test("제도 변경 배경은 기존 비교표 내부에서만 펼쳐짐", () => {
  const { document: d } = boot();
  const comparison = d.querySelector("#beginner-dialog details");
  const background = comparison.querySelector(".reform-background");
  assert(!comparison.hasAttribute("open"));
  assert.equal(background.previousElementSibling.tagName, "TABLE");
  assert.equal(comparison.querySelectorAll("tbody tr").length, 6);
  assert.equal(d.querySelectorAll(".reform-background").length, 1);
  assert.equal(background.querySelectorAll("details,button,a").length, 0);
  for (const text of ["왜 면세제도가 바뀌었나요?", "일본에서 재판매", "출국할 때", "소모품 구매 한도와 특수 포장", "일본 재무성·국세청·관광청 공식 안내 기준"]) assert(background.textContent.includes(text));
});

test("구매기록 상태 순서, 실제 이미지 1장, GREEN RED 안내 분리", () => {
  const { document: d } = boot({ hash: "#beforehome" });
  const block = d.querySelector("#beforehome-content .purchase-status");
  assert.deepEqual([...block.children].slice(0,5).map(el=>el.tagName), ["H3", "H4", "P", "DETAILS", "DIV"]);
  const detail = block.querySelector("details");
  assert(!detail.hasAttribute("open"));
  assert.equal(d.querySelectorAll("#beforehome-content img").length, 1);
  assert.match(detail.querySelector("img").src, /airport-1\.jpg/);
  assert.equal(block.querySelectorAll(".record-icon").length, 3);
  for (const text of ["Completed", "Not Completed", "Not approved or expired", "검사 장소로 이동"]) assert(block.textContent.includes(text));
  assert(d.querySelector("#beforehome-content .airport-result-red"));
  assert.equal(block.querySelector(".result-method-title").textContent, "방법 A : Visit Japan Web 결과");
  const kiosk = block.nextElementSibling;
  assert.equal(kiosk.querySelector(".result-method-title").textContent, "방법 B : Tax Refund 키오스크 결과");
});

test("계산기 우선 배치와 사례 수치·환산 기능 유지", () => {
  const { document: d, input } = boot({ hash: "#summary" });
  const page = d.getElementById("summary");
  assert(page.querySelector(".panel").contains(d.getElementById("amount")));
  const help = page.querySelector(".calculation-help");
  assert(!help.hasAttribute("open"));
  for (const amount of ["9,300", "8,455", "845", "1,358", "285", "1,073"]) assert(help.textContent.includes(amount));
  assert.doesNotMatch(help.textContent, /실제 화면 예시|카드 환급 \/ KRW|세전 적격|소비세 상당액/);
  input("#amount", "11000"); input("#fee", "100"); input("#fx-input", "950");
  assert.equal(d.getElementById("estimate").textContent, "¥900");
  assert.equal(d.getElementById("estimate-krw").textContent, "₩8,550");
});
