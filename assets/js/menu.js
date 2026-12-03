export function initMenu(document, window, actions) {
  const dialog = document.getElementById("site-menu");
  const toggle = document.getElementById("site-menu-toggle");
  const closeButton = document.getElementById("site-menu-close");
  let locked = false;
  let scrollY = 0;
  let previousTop = "";

  function release(restoreScroll = true) {
    if (!locked) return;
    locked = false;
    document.documentElement.classList.remove("menu-open");
    document.body.classList.remove("menu-open");
    document.body.style.top = previousTop;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "전체 메뉴 열기");
    if (restoreScroll) window.scrollTo({ top: scrollY, behavior: "instant" });
  }
  function close({ restoreFocus = true, restoreScroll = true } = {}) {
    if (!dialog.open) return;
    release(restoreScroll);
    dialog.close();
    if (restoreFocus) toggle.focus({ preventScroll: true });
  }
  function open() {
    if (dialog.open) return;
    scrollY = window.scrollY;
    previousTop = document.body.style.top;
    dialog.showModal();
    locked = true;
    document.body.style.top = `-${scrollY}px`;
    document.documentElement.classList.add("menu-open");
    document.body.classList.add("menu-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "전체 메뉴 닫기");
    dialog.querySelector(".site-menu-scroll").scrollTop = 0;
    closeButton.focus({ preventScroll: true });
  }
  toggle.addEventListener("click", () => dialog.open ? close() : open());
  closeButton.addEventListener("click", () => close());
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    close();
  });
  dialog.addEventListener("close", () => {
    // A native/script close outside this controller must also release the lock.
    if (locked && !dialog.open) {
      release();
      toggle.focus({ preventScroll: true });
    }
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    }
    if (event.key !== "Tab") return;
    const targets = [...dialog.querySelectorAll('button:not([disabled]), a[href]')];
    const first = targets[0], last = targets.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  let backdropStart = false;
  const outside = (event) => {
    if (event.target !== dialog) return false;
    const r = dialog.getBoundingClientRect();
    return event.clientX < r.left || event.clientX > r.right ||
      event.clientY < r.top || event.clientY > r.bottom;
  };
  dialog.addEventListener("pointerdown", (event) => { backdropStart = outside(event); });
  dialog.addEventListener("click", (event) => {
    const action = event.target.closest("[data-menu-action]")?.dataset.menuAction;
    if (action && Object.hasOwn(actions, action)) {
      close({ restoreFocus: false });
      actions[action](toggle);
    } else if (backdropStart && outside(event)) close();
    backdropStart = false;
  });
  function enter(page) {
    close({ restoreFocus: false, restoreScroll: false });
    for (const button of dialog.querySelectorAll("[data-route]")) {
      if (button.dataset.route === page) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    }
  }
  enter(document.querySelector(".page.on")?.id);
  return { enter };
}
