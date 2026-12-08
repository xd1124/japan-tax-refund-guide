import { stores } from "../../data/stores.js?v=46645d94895d";
import { providers } from "../../data/providers.js?v=46645d94895d";
import { guideContent } from "../../data/guides.js?v=46645d94895d";
import { checklistItems } from "../../data/checklist.js?v=46645d94895d";
import { changelogEntries } from "../../data/changelog.js?v=46645d94895d";
import { initNavigation } from "./navigation.js?v=46645d94895d";
import { initProviders } from "./providers.js?v=46645d94895d";
import { initGuides } from "./guides.js?v=46645d94895d";
import { initChecklist } from "./checklist.js?v=46645d94895d";
import { initCalculator } from "./calculator.js?v=46645d94895d";
import { initStoreFinder } from "./stores.js?v=46645d94895d";
import { initScrollControls } from "./scroll.js?v=46645d94895d";
import { initChangelog } from "./changelog.js?v=46645d94895d";

import { initBeginner } from "./beginner.js?v=46645d94895d";
import { initHome } from "./home.js?v=46645d94895d";
import { initMenu } from "./menu.js?v=46645d94895d";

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
  let storeFinder, homeView, menuView;
  const navigation = initNavigation(document, window, (page) => {
    if (page === "summary") calculator.refresh();
    storeFinder?.enter(page);
    menuView?.enter(page);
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
  const changelogView = initChangelog(document, data.changelogEntries || changelogEntries);
  const beginnerView = initBeginner(document, window, storage, navigation, guideView);
  menuView = initMenu(document, window, {
    updates: changelogView.open,
    sources: beginnerView.openSources,
  });
  homeView = initHome(document, navigation, guideView);
  const app = { navigation, calculator };
  initialized.set(document, app);
  navigation.start();
  return app;
}

if (typeof document !== "undefined" && typeof window !== "undefined")
  initApp(document, window);
