import test from "node:test";
import assert from "node:assert/strict";
import { boot } from "./helpers.mjs";
import { providers } from "../data/providers.js";
import { refundSummaries } from "../data/refund-details.js";

for (const key of Object.keys(providers)) {
  test(`${key}: 신청·수령 안내 분리와 선택 상태 왕복 보존`, () => {
    const { document: d, click, window: w } = boot({ hash: "#afterbuy" });
    click('[data-shopping-stage="after"]');
    click(`[data-registration="${key}"]`);
    const registration = d.getElementById("shopping-provider-registration");
    assert(registration.textContent.includes(refundSummaries[key].apply));
    assert(!registration.textContent.includes("환급 소요 기간"));
    for (let round = 0; round < 2; round++) {
      click("#shopping-provider-registration .refund-jump");
      assert.equal(d.querySelector(".page.on").id, "beforehome");
      assert.equal(w.lastScroll.top, 0);
      assert.equal(d.querySelector(`[data-refund-provider="${key}"]`).getAttribute("aria-pressed"), "true");
      const receive = d.getElementById("beforehome-content");
      for (const text of [refundSummaries[key].withdraw, refundSummaries[key].timing, `(공식 안내: ${refundSummaries[key].officialTiming})`, "검증되지 않은 개인 경험", "신용카드", "체크카드", "공항 현금 수령"]) {
        assert(receive.textContent.includes(text), text);
      }
      assert.doesNotMatch(receive.innerHTML, /reddit|goldenori|tistory/i);
      click('[data-tabs="beforehome"] [data-tab="airport"]');
      click('[data-tabs="beforehome"] [data-tab="receive"]');
      assert.equal(d.querySelector(`[data-refund-provider="${key}"]`).getAttribute("aria-pressed"), "true");
      click("#beforehome-content .refund-jump");
      assert.equal(d.querySelector(".page.on").id, "afterbuy");
      assert.equal(d.getElementById("shopping-after").hidden, false);
      assert(d.querySelector(`[data-registration="${key}"]`).classList.contains("active"));
    }
  });
}

test("수령 화면에서 바꾼 모든 업체 선택이 등록 화면에 반영됨", () => {
  const { document: d, click } = boot({ hash: "#beforehome" });
  click('[data-tabs="beforehome"] [data-tab="receive"]');
  for (const key of Object.keys(providers)) {
    click(`[data-refund-provider="${key}"]`);
    click("#beforehome-content .refund-jump");
    assert(d.querySelector(`[data-registration="${key}"]`).classList.contains("active"));
    click("#shopping-provider-registration .refund-jump");
  }
});
