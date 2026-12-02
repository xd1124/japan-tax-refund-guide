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
  for (const text of ["5,000엔", "5,500엔", "5,400엔", "3,000엔", "2,000엔", "공동 면세 카운터", "같은 구매자", "환급 완료까지"]) assert(before.textContent.includes(text), text);
  click('[data-registration="ocean"]');
  click("#shopping-registration-open");
  assert.equal(before.hidden, true);
  assert.equal(d.getElementById("shopping-after").hidden, false);
  assert(d.querySelector('[data-registration="ocean"]').classList.contains("active"));
  assert.match(d.getElementById("faq").textContent, /세전 합계 5,000엔 이상/);
  assert.match(d.getElementById("beginner-dialog").textContent, /세전 합계 5,000엔 이상/);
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
