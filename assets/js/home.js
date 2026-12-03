export function initHome(document, navigation, guideView) {
  const home = document.getElementById("home");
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
    const heading = document.querySelector(".page.on h1");
    heading?.setAttribute("tabindex", "-1");
    heading?.focus({ preventScroll: true });
  }
  return { enter };
}
