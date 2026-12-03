import { stores } from "../../data/stores.js?v=bc25bc4a83a6";
import { providers } from "../../data/providers.js?v=bc25bc4a83a6";
import { guideContent } from "../../data/guides.js?v=bc25bc4a83a6";
import { checklistItems } from "../../data/checklist.js?v=bc25bc4a83a6";
import { changelogEntries } from "../../data/changelog.js?v=bc25bc4a83a6";
import { initNavigation } from "./navigation.js?v=bc25bc4a83a6";
import { initProviders } from "./providers.js?v=bc25bc4a83a6";
import { initGuides } from "./guides.js?v=bc25bc4a83a6";
import { initChecklist } from "./checklist.js?v=bc25bc4a83a6";
import { initCalculator } from "./calculator.js?v=bc25bc4a83a6";
import { initStoreFinder } from "./stores.js?v=bc25bc4a83a6";
import { initScrollControls } from "./scroll.js?v=bc25bc4a83a6";
import { initChangelog } from "./changelog.js?v=bc25bc4a83a6";

import { initBeginner } from "./beginner.js?v=bc25bc4a83a6";
import { initHome } from "./home.js?v=bc25bc4a83a6";

const initialized = new WeakMap();
export function initApp(document, window, data = {}) {
  if (initialized.has(document)) return initialized.get(document);
  let storage;
  try {
    storage = window.localStorage;
  } catch {
    /* Privacy settings can block access. */
  }
  const calculator = initCalculator(document, {
    storage,
    fetchRate: (...args) => window.fetch(...args),
  });
  let storeFinder, homeView;
  const navigation = initNavigation(document, window, (page) => {
    if (page === "summary") calculator.refresh();
    storeFinder?.enter(page);
    homeView?.enter(page);
  });
  const providerData = data.providers || providers;
  let guideView;
  const providerView = initProviders(document, providerData,
    () => {},
    () => { guideView.showReceive(); navigation.navigate("beforehome"); },
  );
  guideView = initGuides(document, data.guideContent || guideContent, providerData,
    () => { guideView.showRegistration(); navigation.navigate("afterbuy"); },
  );
  initChecklist(document, storage, data.checklistItems || checklistItems);
  storeFinder = initStoreFinder(
    document,
    data.stores || stores,
    providerData,
    navigation.navigate,
    providerView.select,
  );
  initScrollControls(document, window);
  initChangelog(document, data.changelogEntries || changelogEntries);
  homeView = initHome(document, navigation, guideView);
  const app = { navigation, calculator };
  initialized.set(document, app);
  navigation.start();
  initBeginner(document, window, storage, navigation, guideView);
  return app;
}

if (typeof document !== "undefined" && typeof window !== "undefined")
  initApp(document, window);
