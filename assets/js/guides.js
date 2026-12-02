import { renderRefundReceive } from './refund-receive.js?v=34e696fc3efb';
import { element, animatePanel } from "./dom.js?v=34e696fc3efb";

export function initGuides(document, content, providers, openRegistration = () => {}) {
  const panel = document.getElementById("beforehome-content");
  const tabs = document.querySelector('[data-tabs="beforehome"]');
  function render(key) {
    if (key === "airport") {
      panel.replaceChildren(
        document
          .getElementById("airport-guide-template")
          .content.cloneNode(true),
      );
    } else if (key === "receive") {
      renderRefundReceive(document, panel, providers, openRegistration);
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
    .getElementById("afterbuy")
    .addEventListener("click", (event) => {
      const button = event.target.closest("[data-shopping-stage]");
      if (!button) return;
      selectShopping(button.dataset.shoppingStage);
      if (button.id === "shopping-registration-open") {
        document.querySelector('[data-shopping-stage="after"]').focus();
        document.getElementById("shopping-stage-tabs").scrollIntoView({ block: "start" });
      }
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
  };
}
