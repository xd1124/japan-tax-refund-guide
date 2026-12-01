import test from "node:test";
import assert from "node:assert/strict";
import { boot, memoryStorage } from "./helpers.mjs";
import { initApp } from "../assets/js/app.js";

const key = "tax-refund-beginner-v2026-11";
test("첫 방문 자동 안내, 닫기 기록과 메인 다시 보기", () => {
  const app = boot();
  const dialog = app.document.getElementById("beginner-dialog");
  assert.equal(dialog.open, true);
  app.click("#beginner-close");
  assert.equal(dialog.open, false);
  assert.equal(JSON.parse(app.storage.getItem(key)), "seen");
  assert(!boot({ storage: app.storage }).document.getElementById("beginner-dialog").open);
  app.click("#beginner-open");
  assert.equal(dialog.open, true);
  app.click("#beginner-done");
  assert.equal(dialog.open, false);
});

test("다시 보지 않기 저장·재방문·수동 열기 및 설정 해제", () => {
  const first = boot();
  first.document.getElementById("beginner-never").checked = true;
  first.click("#beginner-done");
  assert.equal(JSON.parse(first.storage.getItem(key)), "never");
  const next = boot({ storage: first.storage });
  const dialog = next.document.getElementById("beginner-dialog");
  assert(!dialog.open);
  next.click("#beginner-open");
  assert.equal(dialog.open, true);
  assert.equal(next.document.getElementById("beginner-never").checked, true);
  next.document.getElementById("beginner-never").checked = false;
  next.click("#beginner-done");
  assert.equal(JSON.parse(next.storage.getItem(key)), "seen");
});

test("직접 해시 진입을 가리지 않고 초기화 리스너 중복 없음", () => {
  const app = boot({ hash: "#stores" });
  const dialog = app.document.getElementById("beginner-dialog");
  assert(!dialog.open);
  assert.equal(app.document.querySelector(".page.on").id, "stores");
  let opens = 0;
  dialog.showModal = () => { opens++; dialog.open = true; };
  assert.equal(initApp(app.document, app.window), app.app);
  app.app.navigation.navigate("home");
  app.click("#beginner-open");
  assert.equal(opens, 1);
});

test("저장소 차단·손상 시에도 안내와 닫기 정상", () => {
  for (const storage of [memoryStorage({ [key]: "invalid JSON" }), {
    getItem() { throw new Error("blocked"); },
    setItem() { throw new Error("blocked"); },
  }]) {
    const app = boot({ storage });
    assert.equal(app.document.getElementById("beginner-dialog").open, true);
    assert.doesNotThrow(() => app.click("#beginner-done"));
  }
});

for (const [target, page, selector] of [
  ["shopping", "afterbuy", "#shopping-before"],
  ["stores", "stores", "#stores #store-finder"],
  ["register", "afterbuy", "#shopping-after"],
  ["airport", "beforehome", '[data-tab="airport"].active'],
  ["receive", "beforehome", '[data-tab="receive"].active'],
]) {
  test(`초보 안내 ${target} 바로가기와 상단 이동`, () => {
    const app = boot();
    app.click(`[data-beginner-target="${target}"]`);
    assert.equal(app.document.getElementById("beginner-dialog").open, false);
    assert.equal(app.document.querySelector(".page.on").id, page);
    assert(app.document.querySelector(selector));
    assert(!app.document.querySelector(selector).hidden);
    assert.equal(app.window.lastScroll.top, 0);
    assert.equal(app.document.querySelector(".page.on h1").getAttribute("tabindex"), "-1");
  });
}

test("안내 4단계·접힌 비교표·공식 출처와 안내 라벨 유지", () => {
  const { document: d } = boot();
  assert.equal(d.querySelectorAll(".beginner-flow li").length, 4);
  assert(!d.querySelector("#beginner-dialog details").hasAttribute("open"));
  assert.equal(d.querySelectorAll("#beginner-dialog table tbody tr").length, 6);
  for (const link of d.querySelectorAll(".beginner-source a")) {
    assert.match(link.href, /^https:\/\/www\.(customs|mlit)\.go\.jp\//);
    assert.match(link.rel, /noopener/);
  }
  assert.match(d.getElementById("shopping-stage-tabs").textContent, /계산 후 할 일/);
  const tabs = d.querySelector('[data-tabs="beforehome"]');
  assert.match(tabs.textContent, /공항에서 할 일/);
  assert(![...tabs.childNodes].some(node => node.nodeType === 3 && node.textContent.trim()));
});
