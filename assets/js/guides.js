import { refundDetails, refundSummaries } from "../../data/refund-details.js?v=523f8e419888";
import { element, externalLink, animatePanel } from "./dom.js?v=523f8e419888";

export function initGuides(document, content, providers, onProviderChange = () => {}, openRegistration = () => {}) {
  const panel = document.getElementById("beforehome-content");
  const tabs = document.querySelector('[data-tabs="beforehome"]');
  let selectedProvider = Object.keys(providers)[0];
  let receiveSelect;
  function renderRefundDetail(key, target) {
    const summary = refundSummaries[key];
    const detail = refundDetails[key];
    if (!summary) {
      target.replaceChildren(element(document, "p", "notice", "영수증 또는 업체 앱에서 확인해 주세요. 실제 수령 사례는 아직 확인되지 않았습니다."));
      return;
    }
    const grid = element(document, "div", "provider-grid");
    for (const [label, value] of [
      ["언제까지 돈 받기를 신청해야 하나요?", summary.withdraw],
      ["돈은 언제 들어오나요?", summary.timing + "\n(공식 안내: " + summary.officialTiming + ")"]
    ]) {
      const row = element(document, "div", "provider-row");
      row.append(element(document, "div", "provider-label", label), element(document, "div", "provider-value", value));
      grid.append(row);
    }
    const source = key === "ocean" ? detail?.source : key === "pie" ? providers[key].sources.find(([label, url]) => url.includes("2417438")) : key === "globalblue" ? providers[key].sources.find(([label, url]) => url.includes("helpCenter")) : null;
    if (source) grid.append(externalLink(document, source[0], source[1], "source-link"));
    target.replaceChildren(grid);
  }
  function appendRefundGuide() {
    const section = element(document, "div", "refund-detail");
    section.append(element(document, "h3", "", "환급금은 어떻게 들어오나요?"));
    const common = element(document, "div", "provider-grid");
    for (const [label, value] of [
      ["신용카드", "카드 이용대금에서 차감 또는 결제계좌로 입금"],
      ["체크카드", "일반적으로 카드에 연결된 계좌로 입금"],
      ["환율", "구매 당시 환율과 다를 수 있어요. 환급 화면의 예상 수령액을 확인하세요."]
    ]) {
      const row = element(document, "div", "provider-row");
      row.append(element(document, "div", "provider-label", label), element(document, "div", "provider-value", value));
      common.append(row);
    }
    section.append(common, element(document, "p", "notice", "※ 실제 반영 방식과 기간은 카드사·환급업체마다 다를 수 있습니다."), element(document, "h3", "", "업체별 출금 기한·소요 기간"));
    const choices = element(document, "div", "seg");
    const target = element(document, "div");
    const keys = Object.keys(providers);
    function select(key) {
      if (!providers[key]) return;
      selectedProvider = key;
      for (const button of choices.querySelectorAll("button")) {
        button.classList.toggle("active", button.dataset.refundProvider === key);
        button.setAttribute("aria-pressed", String(button.dataset.refundProvider === key));
      }
      renderRefundDetail(key, target);
    }
    for (const key of keys) {
      const button = element(document, "button", "", providers[key].tabLabel);
      button.type = "button";
      button.dataset.refundProvider = key;
      choices.append(button);
    }
    choices.addEventListener("click", event => {
      const key = event.target.closest("[data-refund-provider]")?.dataset.refundProvider;
      if (key) { select(key); onProviderChange(key); }
    });
    section.append(choices, target, element(document, "p", "notice", "※ 2026년 11월 이후 여행자 후기 참고. 검증되지 않은 개인 경험이며 실제 지급 기간을 보장하지 않습니다."));
    panel.append(section, document.getElementById("cash-refund-template").content.cloneNode(true));
    const back = element(document, "button", "smallbtn refund-jump", "아직 환급 등록을 하지 않았다면? →");
    back.type = "button";
    back.addEventListener("click", openRegistration);
    panel.append(back);
    receiveSelect = select;
    if (keys.length) select(selectedProvider);
  }
  function render(key) {
    receiveSelect = undefined;
    if (key === "airport") {
      panel.replaceChildren(
        document
          .getElementById("airport-guide-template")
          .content.cloneNode(true),
      );
    } else {
      const data = content.stages[key];
      if (!data) return;
      const steps = element(document, "div", "steps");
      for (const [title, text] of data.steps) {
        const row = element(document, "div", "step"),
          body = element(document, "div");
        body.append(
          element(document, "b", "", title),
          element(document, "span", "", text),
        );
        row.append(body);
        steps.append(row);
      }
      panel.replaceChildren(
        element(document, "div", "kicker", "SELECTED / " + data.title),
        element(document, "h2", "", data.title),
        element(document, "p", "sub", data.text),
        steps,
      );
      if (key === "receive") appendRefundGuide();
    }
    tabs
      .querySelectorAll("button")
      .forEach((button) =>
        button.classList.toggle("active", button.dataset.tab === key),
      );
    animatePanel(panel);
  }
  tabs.addEventListener("click", (event) => {
    const key = event.target.closest("[data-tab]")?.dataset.tab;
    if (key) render(key);
  });
  document
    .getElementById("shopping-stage-tabs")
    .addEventListener("click", (event) => {
      const button = event.target.closest("[data-shopping-stage]");
      if (!button) return;
      selectShopping(button.dataset.shoppingStage);
    });
  function selectShopping(stage) {
      const before = stage === "before";
      document
        .querySelectorAll("#shopping-stage-tabs button")
        .forEach((node) => node.classList.toggle("active", node.dataset.shoppingStage === stage));
      document.getElementById("shopping-before").hidden = !before;
      document.getElementById("shopping-after").hidden = before;
  }
  render("airport");
  return {
    showReceive: () => render("receive"),
    showAirport: () => render("airport"),
    showShopping: () => selectShopping("before"),
    showRegistration: () => selectShopping("after"),
    selectProvider(key) {
      if (!providers[key]) return;
      selectedProvider = key;
      receiveSelect?.(key);
    },
  };
}
