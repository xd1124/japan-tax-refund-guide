export function initHome(document, navigation, guideView) {
  const home = document.getElementById("home");
  const menu = document.getElementById("site-menu");
  const toggle = document.getElementById("site-menu-toggle");
  function setMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.addEventListener("click", () => setMenu(menu.hidden));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.hidden && !document.querySelector("dialog[open]")) {
      setMenu(false);
      toggle.focus();
    }
  });
  const views = {
    shopping: [guideView.showShopping, "afterbuy"],
    registration: [guideView.showRegistration, "afterbuy"],
    airport: [guideView.showAirport, "beforehome"],
    receive: [guideView.showReceive, "beforehome"],
  };
  home.addEventListener("click", (event) => {
    const key = event.target.closest("[data-guide-view]")?.dataset.guideView;
    if (!Object.hasOwn(views, key)) return;
    const [select, route] = views[key];
    select();
    navigation.navigate(route);
  });
  function enter(page) {
    setMenu(false);
    for (const button of menu.querySelectorAll("[data-route]")) {
      if (button.dataset.route === page) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    }
    const heading = document.querySelector(".page.on h1");
    heading?.setAttribute("tabindex", "-1");
    heading?.focus({ preventScroll: true });
  }
  return { enter };
}
